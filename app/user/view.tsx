"use client";
import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { Suspense, use, useState } from "react";




type Props = {
    user: AppDB_Types["user"]["detailMin"],
    staffs: Promise<AppDB_Types["staff"]["detail"][]>,
    languages: Promise<AppDB_Types["language"]["model"][]>
}

export function PageView({ user, staffs, languages }: Props) {

    const [languageId, setLanguageId] = useState(user.langId ?? undefined);
    const [isUserIdVisible, setIsUserIdVisible] = useState(false);

    
    return (
        <AppLayout title="ガイカレまつり" detail="USER" navigation={<AppNavigation />}>
            <div className="flex flex-col gap-5 p-2">
                <h2
                    className="mt-1 text-2xl font-bold tracking-tight"
                    onDoubleClick={() => setIsUserIdVisible(c => !c)}
                >
                    User Info
                </h2>
                <section
                    hidden={!isUserIdVisible}
                    className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm"
                >
                    <h2 className="text-sm font-semibold text-gray-500">ユーザーID</h2>
                    <p className="mt-2 break-all text-sm text-gray-800">{user.id}</p>
                </section>
                <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="mb-3 text-sm font-semibold text-gray-500">言語</h2>
                    <Suspense >
                        <SelectLanguage selectedLanguageId={languageId} languages={languages} onChange={setLanguageId} />
                    </Suspense>
                </section>
                <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="mb-3 text-sm font-semibold text-gray-500">スタッフ</h2>
                    <StoreStaffList staffs={staffs} />
                </section>
                <Button
                    className="w-full mt-1"
                    onClick={() => signOut({redirect: true, callbackUrl: "/"})}
                >
                    ログアウト
                </Button>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600">
                    <Link className="underline underline-offset-2 hover:text-gray-900" href="/privacy">
                        プライバシーポリシー
                    </Link>
                    <Link className="underline underline-offset-2 hover:text-gray-900" href="/terms">
                        利用規約
                    </Link>
                </div>
            </div>
        </AppLayout>
    )
}




type SelectLanguage_Props = {
    selectedLanguageId?: string,
    languages: Promise<AppDB_Types["language"]["model"][]>,
    onChange: (languageId?: string) => void
}

function SelectLanguage({ selectedLanguageId, languages, onChange }: SelectLanguage_Props) {
    const data = use(languages);

    return (
        <select
            aria-label="言語"
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
            value={selectedLanguageId}
            onChange={(e) => {
                onChange(e.target.value === "" ? undefined : e.target.value);
            }}
        >
            <option value="">
                Default
            </option>
            {data.map((language) => (
                <option key={language.id} value={language.id}>
                    {language.name}
                </option>
            ))}
        </select>
    );
}






type StoreStaffList_Props = {
    staffs: Promise<AppDB_Types["staff"]["detail"][]>
}

function StoreStaffList({ staffs }: StoreStaffList_Props) {
    const data = use(staffs);



    return (
        <div className="flex flex-col gap-3">
            {data.map((staff) => (
                <Link
                    className="flex items-center gap-4 rounded-lg border border-gray-200 bg-white p-3 transition-colors hover:border-gray-300 hover:bg-gray-50"
                    href={`/store/${staff.store.id}/staff`}
                    key={staff.id}
                >
                    <div className="size-16 overflow-hidden rounded-md bg-gray-100">
                        {
                            staff.store.img &&
                            <Image
                                src={staff.store.img.url} alt={""}
                                width={64}
                                height={64}
                                className="size-full shrink-0 object-cover"
                            />
                        }
                    </div>
                    <span className="font-medium text-gray-800">{staff.store.name}</span>
                </Link>
            ))}
        </div>
    )
}
