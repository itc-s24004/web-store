import { AppAPI } from "@/libs/api";
import { API_Route } from "@/libs/api/route";
import { AppDB } from "@/libs/db";
import { NextResponse } from "next/server";
import z from "zod";
import { app_api_map_gen, app_api_response } from "../../api";

export type AppAPI_top__productGroup = app_api_map_gen<{
    POST: {
        req: { params: undefined, body: { productGroupId: string } },
        res: app_api_response<{ id: string }>
    }
}>

const POST_BODY = z.object({ productGroupId: z.string().min(1) });

export const { POST } = API_Route<AppAPI_top__productGroup>({
    POST: async (req) => {
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();
        const permission = await AppAPI.permission.check(email);
        if (!permission?.isAdmin) return AppAPI.response.genError.Forbidden();
        const body = POST_BODY.safeParse(await req.json());
        if (!body.success) return AppAPI.response.genError.BadRequest();
        try {
            const data = await AppDB.topProductGroup.add(body.data.productGroupId);
            return NextResponse.json({ success: true, data });
        } catch {
            return AppAPI.response.genError.ServerError();
        }
    }
})
