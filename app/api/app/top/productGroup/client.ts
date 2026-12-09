import { api_client_req } from "../../client";
import { AppAPI_top__productGroup } from "./route";
import { AppAPI_top__productGroup__id } from "./[id]/route";

export function add(productGroupId: string) {
    return api_client_req<AppAPI_top__productGroup, "POST">("/api/app/top/productGroup", "POST", undefined, { productGroupId });
}

export function remove(id: string) {
    return api_client_req<AppAPI_top__productGroup__id, "DELETE">(`/api/app/top/productGroup/${id}`, "DELETE", undefined, undefined);
}
