import { api_client_req } from "../../client";
import { AppAPI_top__storePost } from "./route";
import { AppAPI_top__storePost__id } from "./[id]/route";

export function add(storePostId: string) {
    return api_client_req<AppAPI_top__storePost, "POST">("/api/app/top/storePost", "POST", undefined, { storePostId });
}

export function remove(id: string) {
    return api_client_req<AppAPI_top__storePost__id, "DELETE">(`/api/app/top/storePost/${id}`, "DELETE", undefined, undefined);
}
