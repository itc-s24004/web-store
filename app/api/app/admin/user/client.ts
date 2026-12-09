import { api_client_req } from "@/app/api/app/client";
import type { AppAPI_admin_user__userId__permission } from "./[userId]/permission/route";
import type { AppAPI_admin_user__userId__unlock } from "./[userId]/unlock/route";

export function setAdmin(userId: string, isAdmin: boolean) {
    return api_client_req<AppAPI_admin_user__userId__permission, "PATCH">(
        `/api/app/admin/user/${userId}/permission`,
        "PATCH",
        undefined,
        { isAdmin }
    );
}

export function unlock(userId: string) {
    return api_client_req<AppAPI_admin_user__userId__unlock, "POST">(
        `/api/app/admin/user/${userId}/unlock`,
        "POST",
        undefined,
        undefined
    );
}
