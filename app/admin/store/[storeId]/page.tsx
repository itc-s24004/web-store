import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { forbidden, notFound, unauthorized } from "next/navigation";
import { connection } from "next/server";
import { PageView } from "./view";
import { AppDB } from "@/libs/db";
import { AppCrypto } from "@/libs/crypto/crypto";

export const instant = false;

export default async function Page({ params }: genNextRequestParams<"storeId">) {
    await connection();

    const email = await AppAPI.session.getEmail();
    if (!email) unauthorized();

    const permission = await AppAPI.permission.check(email);
    if (!permission) unauthorized();

    if (!permission.isAdmin) forbidden();

    const { storeId } = await params;
    const [store, entries] = await Promise.all([
        AppDB.store.model.get(storeId),
        AppDB.staff.store.edit.gets(storeId)
    ]);
    if (!store) notFound();

    const staffs = entries.map((staff) => ({
        ...staff,
        userId: AppCrypto.decrypt(staff.userId)
    }));

    return <PageView storeId={storeId} store={store} staffs={staffs} />;
}