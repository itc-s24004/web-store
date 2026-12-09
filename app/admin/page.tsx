import { AppAPI } from "@/libs/api";
import { redirect, unauthorized } from "next/navigation";
import { connection } from "next/server";

export const instant = false;

export default async function Page() {
    await connection();
    const email = await AppAPI.session.getEmail();
    if (!email) unauthorized();

    await AppAPI.permission.firstAdmin(email);



    redirect("/admin/top");
}