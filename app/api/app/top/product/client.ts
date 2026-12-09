import { api_client_req } from "../../client";
import { AppAPI_top__product } from "./route";
import { AppAPI_top__product__id } from "./[id]/route";

export function add(productId: string) {
    return api_client_req<AppAPI_top__product, "POST">("/api/app/top/product", "POST", undefined, { productId });
}

export function remove(id: string) {
    return api_client_req<AppAPI_top__product__id, "DELETE">(`/api/app/top/product/${id}`, "DELETE", undefined, undefined);
}
