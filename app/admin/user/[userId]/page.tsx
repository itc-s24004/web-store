import { genNextRequestParams } from "@/app/api/app/api";
import { AppAPI } from "@/libs/api";
import { forbidden, notFound, unauthorized } from "next/navigation";
import { connection } from "next/server";
import { AppDB } from "@/libs/db";
import { PageView } from "./view";

export const instant = false;

export default async function Page({ params }: genNextRequestParams<"userId">) {
    await connection();

    const email = await AppAPI.session.getEmail();
    if (!email) unauthorized();

    const permission = await AppAPI.permission.check(email);
    if (!permission) unauthorized();
    
    const allow = permission.isAdmin;
    if (!allow) forbidden();

    const { userId } = await params;
    const user = await AppDB.user.get(userId);
    if (!user) notFound();

    const filterDate = new Date();
    filterDate.setHours(filterDate.getHours() - 24);
    const orders = AppDB.order.canceled.model.gets(userId, filterDate);

    return (
        <PageView
            user={user}
            orders={orders}
        />
    );
}