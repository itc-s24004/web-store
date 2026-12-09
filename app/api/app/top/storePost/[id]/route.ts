import { AppAPI } from "@/libs/api";
import { API_Route } from "@/libs/api/route";
import { AppDB } from "@/libs/db";
import { NextResponse } from "next/server";
import { app_api_map_gen, app_api_response } from "../../../api";

export type AppAPI_top__storePost__id = app_api_map_gen<{
    DELETE: {
        req: {
            pathParams: "id",
            params: undefined,
            body: undefined
        },
        res: app_api_response<undefined>
    }
}>

export const { DELETE } = API_Route<AppAPI_top__storePost__id>({
    DELETE: async (_req, { params }) => {
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();
        const permission = await AppAPI.permission.check(email);
        if (!permission?.isAdmin) return AppAPI.response.genError.Forbidden();

        const { id } = await params;
        try {
            await AppDB.topStorePost.remove(id);
            return NextResponse.json({ success: true, data: undefined });
        } catch {
            return AppAPI.response.genError.ServerError();
        }
    }
})
