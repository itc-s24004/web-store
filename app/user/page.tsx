import { AppAPI } from "@/libs/api";
import { PageView } from "./view";
import { forbidden, redirect, unauthorized } from "next/navigation";
import { AppDB } from "@/libs/db";
import { connection } from "next/server";


export const instant = false;


export default async function Page() {
    await connection();


    const email = await AppAPI.session.getEmail();
    if (!email) redirect("/login");

    const user = await AppDB.user.email.detailMin.getCache(email);
    if (!user) unauthorized();
    
    const staffs = AppDB.staff.user.detail.get(email);
    const languages = AppDB.language.getAll();

    return <PageView user={user} staffs={staffs} languages={languages} />;
}