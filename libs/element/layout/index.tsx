"use client"

import { AppDB_Types } from "@/libs/db"
import { Button } from "@/libs/element/button"
import { Bell, Menu } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import React, { Suspense, use, useState } from "react"






type Props = {
    title: string,
    detail?: string,
    navigation?: React.ReactNode,
    children?: React.ReactNode,
    initialShowNavigation?: boolean
    user?: Promise<AppDB_Types["user"]["detailMin"] | null>
}

export function AppLayout({ title, detail, navigation, children, initialShowNavigation = false, user }: Props) {
    const [showNavigation, setShowNavigation] = useState(initialShowNavigation);
    
    return (
        <div className="w-full h-dvh flex flex-col text-(--text-color) bg-(--background)">
            <header className="flex py-3 px-8 pl-3 items-center bg-(--app-theme-background) text-(--app-theme-text)">
                <div className="flex-1 flex gap-2 items-center">
                    <Button onClick={() => setShowNavigation(c => !c)}
                        hidden={navigation === undefined}
                        className="hidden md:block bg-(--app-theme-background-sub) p-2 rounded-full shrink-0 size-fit"
                    >
                        <Menu size={25} strokeWidth={3} className="text-(--app-theme-text-sub)" />
                    </Button>
                    <div className="size-12 bg-red-500 rounded-lg overflow-hidden">
                        <Image src={"/logo.png"} alt="logo" width={50} height={50} />
                        {/* {logoURL && <Image src={"/logo.png"} alt="logo" width={50} height={50} />} */}
                    </div>
                    <div className="">
                        <Link href="/">
                            <h1 className="text-xl font-bold min-h-lh">{title}</h1>
                        </Link>
                        <p className="text-s font-bold text-(--app-theme-text-sub) min-h-lh">{detail}</p>
                    </div>
                </div>
                <Suspense>
                    {
                        user !== undefined &&
                        <Toast user={user} />
                    }
                </Suspense>
            </header>
            <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
                <main className="flex-1 overflow-y-auto bg-(--background)">
                    <div className="max-w-7xl mx-auto px-4">
                        {children}
                    </div>
                </main>
                <nav
                    className={[
                        navigation ? "" : "hidden",
                        "flex flex-col-reverse justify-end md:transition-all md:duration-500 ease-in-out bg-(--app-theme-background-sub) text-(--app-theme-text)",
                        "md:w-sm md:absolute md:z-100 md:left-0 md:h-full",
                        showNavigation ? "md:max-w-sm md:opacity-100" : "md:max-w-0 md:opacity-0 md:pointer-events-none",
                    ].join(" ")}
                >
                    {navigation}
                </nav>
            </div>
        </div>
    )
}



type Toast_Props = {
    user: Promise<AppDB_Types["user"]["detailMin"] | null>
}

function Toast({ user }: Toast_Props) {
    const data = use(user);


    return (
        data === null ? (
            <Link href="/login">
                <span>ログイン</span>
            </Link>
        ) : (
            <Link href="/messages" className="relative p-2 border border-2 rounded-lg bg-(--app-theme-background-sub) text-(--app-theme-text-sub) hover:text-(--app-theme-text) transition-colors">
                <Bell size={25} />
                {data._count.messages > 0 && <span className="size-3 rounded-full bg-blue-500 absolute top-1 right-1" />}
            </Link>
        )
    )
}