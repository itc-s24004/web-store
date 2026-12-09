import { api_client_req } from "../client";
import { AppAPI_store } from "./route";

export function add(data: AppAPI_store["POST"]["req"]["body"]) {
    return api_client_req<AppAPI_store, "POST">(`/api/app/store`, "POST", undefined, data);

}


export * from "./[storeId]/client"