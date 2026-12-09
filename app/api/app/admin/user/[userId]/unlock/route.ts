import { app_api_map_gen, app_api_response } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { API_Route } from "@/libs/api/route";
import { AppDB } from "@/libs/db";
import { NextResponse } from "next/server";

export type AppAPI_admin_user__userId__unlock = app_api_map_gen<{
    POST: {
        req: {
            pathParams: "userId",
            params: undefined,
            body: undefined
        },
        res: app_api_response<undefined>
    }
}>

export const {
    POST
} = API_Route<AppAPI_admin_user__userId__unlock>({
    POST: async (_req, { params }) => {
        const email = await AppAPI.session.getEmail();
        if (!email) return AppAPI.response.genError.Unauthorized();

        const permission = await AppAPI.permission.get(email);
        if (!permission) return AppAPI.response.genError.Unauthorized();
        if (!permission.isAdmin) return AppAPI.response.genError.Forbidden();

        const { userId } = await params;

        try {
            await AppDB.user.update(userId, { lockTime: new Date() });
            return NextResponse.json({
                success: true,
                data: undefined
            });
        } catch (error) {
            console.error(error);
            return AppAPI.response.genError.ServerError();
        }
    }
});
