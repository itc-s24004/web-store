import { app_api_map_gen, app_api_response } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { API_Route } from "@/libs/api/route";
import { AppDB } from "@/libs/db";
import { NextResponse } from "next/server";
import z from "zod";

export type AppAPI_admin_user__userId__permission = app_api_map_gen<{
    PATCH: {
        req: {
            pathParams: "userId",
            params: undefined,
            body: {
                isAdmin: boolean
            }
        },
        res: app_api_response<undefined>
    }
}>;

const PATCH_BODY = z.object({
    isAdmin: z.boolean()
}) satisfies z.ZodType<AppAPI_admin_user__userId__permission["PATCH"]["req"]["body"]>;

export const {
    PATCH
} = API_Route<AppAPI_admin_user__userId__permission>({
    PATCH: async (req, { params }) => {
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();

        const permission = await AppAPI.permission.get(email);
        if (!permission) return AppAPI.response.genError.Unauthorized();
        if (!permission.isAdmin) return AppAPI.response.genError.Forbidden();

        const body = PATCH_BODY.safeParse(await req.json());
        if (!body.success) return AppAPI.response.genError.BadRequest();

        const { userId } = await params;
        try {
            await AppDB.user.update(userId, { isAdmin: body.data.isAdmin });
            return NextResponse.json<AppAPI_admin_user__userId__permission["PATCH"]["res"]>({
                success: true,
                data: undefined
            });
        } catch (error) {
            console.error(error);
            return AppAPI.response.genError.ServerError();
        }
    }
});
