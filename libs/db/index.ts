
import * as _custom from "./_custom"
import * as cartItem from "./cartItem"
import * as customPage from "./customPage"
import * as image from "./image"
import * as language from "./language"
import * as order from "./order"
import * as product from "./product"
import * as productGroup from "./productGroup"
import * as productGroupItem from "./productGroupItem"
import * as topProduct from "./topProduct"
import * as topProductGroup from "./topProductGroup"
import * as topStorePost from "./topStorePost"
import * as serviceKey from "./serviceKey"
import * as staff from "./staff"
import * as store from "./store"
import * as storePost from "./storePost"
import * as systemText from "./systemText"
import * as systemVerifyKey from "./systemVerifyKey"
import * as user from "./user"
import * as userVerifyKey from "./userVerifyKey"

export const AppDB = {
    _custom,
    cartItem,
    customPage,
    image,
    language,
    order,
    product,
    productGroup,
    productGroupItem,
    topProduct,
    topProductGroup,
    topStorePost,
    serviceKey,
    staff,
    store,
    storePost,
    systemText,
    systemVerifyKey,
    user,
    userVerifyKey
}

export type AppDB_Types = {
    _custom: _custom.models,
    cartItem: cartItem.models,
    customPage: customPage.models,
    image: image.models,
    language: language.models,
    order: order.models,
    product: product.models,
    productGroup: productGroup.models,
    productGroupItem: productGroupItem.models,
    topProduct: topProduct.models,
    topProductGroup: topProductGroup.models,
    topStorePost: topStorePost.models,
    serviceKey: serviceKey.models,
    staff: staff.models,
    store: store.models,
    storePost: storePost.models,
    systemText: systemText.models,
    systemVerifyKey: systemVerifyKey.models,
    user: user.models,
    userVerifyKey: userVerifyKey.models
}