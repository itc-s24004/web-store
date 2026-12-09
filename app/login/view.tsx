"use client"


import { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { AppLayout } from "@/libs/element/layout";
import { AppNavigation } from "@/libs/element/layout/navigation";
import { signIn } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type PageView_Props = {
    
} & AppDB_Types["_custom"]["base"]["model"]

export function PageView(props: PageView_Props) {
    void props;
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
    const agreedToRequiredDocuments = agreedToTerms && agreedToPrivacy;
    
    return (
        <AppLayout title={"ガイカレまつり"} detail={"login"} navigation={<AppNavigation />}>
            <div className="mx-auto flex w-full max-w-lg flex-col justify-center gap-8 rounded-3xl  p-6 text-(--text-color)  sm:p-10">
                <section className="flex flex-col items-center gap-5">
                    <Image src="/logo_512.png" alt="" width={96} height={96} className="rounded-2xl" />
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-center text-sm text-(--text-color-sub)">Google アカウントでログインしてください。</p>
                    </div>
                </section>
                <section className="flex flex-col gap-5">
                    <div className="flex flex-col gap-3 text-sm">
                        <label className="flex cursor-pointer items-start gap-3">
                            <input
                                type="checkbox"
                                checked={agreedToTerms}
                                onChange={(event) => setAgreedToTerms(event.target.checked)}
                                className="mt-0.5 size-4 shrink-0 accent-(--app-theme-sub)"
                            />
                            <span>
                                <Link href="/terms" className="font-semibold underline underline-offset-2">
                                    利用規約
                                </Link>
                                に同意します。
                            </span>
                        </label>
                        <label className="flex cursor-pointer items-start gap-3">
                            <input
                                type="checkbox"
                                checked={agreedToPrivacy}
                                onChange={(event) => setAgreedToPrivacy(event.target.checked)}
                                className="mt-0.5 size-4 shrink-0 accent-(--app-theme-sub)"
                            />
                            <span>
                                <Link href="/privacy" className="font-semibold underline underline-offset-2">
                                    プライバシーポリシー
                                </Link>
                                に同意します。
                            </span>
                        </label>
                    </div>
                    <Button
                        className="rounded-xl border-2 border-(--container-background-sub) p-4 font-bold disabled:cursor-not-allowed disabled:opacity-50"
                        onClick={() => signIn("google", {
                            redirect: true,
                            callbackUrl: "/"
                        })}
                        disabled={!agreedToRequiredDocuments}
                    >
                        Google アカウントでログイン
                    </Button>
                </section>
            </div>
        </AppLayout>
    )
}