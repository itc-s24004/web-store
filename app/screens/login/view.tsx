"use client"

import { S_Layout } from "@/app/screens/comp/layout";
import { S_Navigation } from "@/app/screens/comp/navigation";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function PageView() {
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);
    const agreedToRequiredDocuments = agreedToTerms && agreedToPrivacy;

    return (
        <S_Layout title={"ガイカレまつり"} detail={"login"} navigation={<S_Navigation />}>
            <div className="mx-auto flex w-full max-w-lg flex-col justify-center gap-8 rounded-3xl  p-6 text-(--text-color)  sm:p-10">
                <section className="flex flex-col items-center gap-5">
                    <Image src="/logo_512.png" alt="" width={96} height={96} className="rounded-2xl" />
                    <div className="flex flex-col items-center gap-2">
                        <h2 className="text-2xl font-bold tracking-tight text-(--app-theme-sub)">ログイン</h2>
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
                    <button
                        type="button"
                        disabled={!agreedToRequiredDocuments}
                        className="flex cursor-pointer items-center justify-center gap-3 rounded-xl border-2 border-(--container-background-sub) bg-white p-4 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <span className="flex size-8 items-center justify-center text-xl font-bold text-[#4285F4]">G</span>
                        <span>Google アカウントでログイン</span>
                    </button>
                </section>
            </div>
        </S_Layout>
    )
}