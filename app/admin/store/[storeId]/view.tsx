"use client"

import { API_Client } from "@/app/api/app/client"
import { AppDB_Types } from "@/libs/db"
import { Button } from "@/libs/element/button"
import { useAPI } from "@/libs/element/state/useAPI"
import { AppLayout } from "@/libs/element/layout"
import { ArrowLeft, MailPlus, Save, Store, Trash2, Users } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { AdminNavigation } from "../../navigation"

type Props = {
    storeId: string,
    store: AppDB_Types["store"]["model"],
    staffs: AppDB_Types["staff"]["edit"][]
}

type Feedback = {
    kind: "success" | "error",
    message: string
}

export function PageView({ storeId, store: initialStore, staffs: initialStaffs }: Props) {
    const [store, setStore] = useState(initialStore)
    const [staffs, setStaffs] = useState(initialStaffs)
    const [name, setName] = useState(initialStore.name)
    const [description, setDescription] = useState(initialStore.description)
    const [email, setEmail] = useState("")
    const [feedback, setFeedback] = useState<Feedback | null>(null)

    const saveStore = useAPI(async () => {
        const updatedName = name.trim()
        const updatedDescription = description.trim()
        if (!updatedName || !updatedDescription) return

        const res = await API_Client.store.update(storeId, {
            name: updatedName,
            description: updatedDescription
        })

        if (!res?.body.success) {
            setFeedback({ kind: "error", message: "店舗情報を保存できませんでした。時間をおいて再度お試しください。" })
            return
        }

        setStore((current) => ({ ...current, name: updatedName, description: updatedDescription }))
        setFeedback({ kind: "success", message: "店舗情報を保存しました。" })
    })

    const addStaff = useAPI(async (staffEmail: string) => {
        const normalizedEmail = staffEmail.trim()
        if (staffs.some((staff) => staff.userId.toLowerCase() === normalizedEmail.toLowerCase())) {
            setFeedback({ kind: "error", message: "このスタッフはすでに登録されています。" })
            return
        }

        const res = await API_Client.store.staff.add(storeId, normalizedEmail)
        if (!res?.body.success) {
            setFeedback({ kind: "error", message: "スタッフを追加できませんでした。メールアドレスをご確認ください。" })
            return
        }

        setStaffs((current) => [...current, { ...res.body.data, userId: normalizedEmail }])
        setEmail("")
        setFeedback({ kind: "success", message: "スタッフを追加しました。" })
    })

    function updateStaff(staffId: string, isOwner: boolean) {
        setStaffs((current) => current.map((staff) => staff.id === staffId ? { ...staff, isOwner } : staff))
    }

    function removeStaff(staffId: string) {
        setStaffs((current) => current.filter((staff) => staff.id !== staffId))
    }

    return (
        <AppLayout title="店舗管理" detail={store.name} navigation={<AdminNavigation />}>
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4">
                <Link
                    href="/admin/store"
                    className="flex w-fit items-center gap-2 text-sm font-semibold text-(--app-theme-sub) transition-opacity hover:opacity-70"
                >
                    <ArrowLeft size={16} aria-hidden="true" />
                    店舗一覧へ戻る
                </Link>

                {feedback && (
                    <p
                        role={feedback.kind === "error" ? "alert" : "status"}
                        className={`rounded-lg border p-3 text-sm ${
                            feedback.kind === "error"
                                ? "border-(--error)/30 bg-(--error)/5 text-(--error)"
                                : "border-(--app-theme)/30 bg-(--app-theme)/5 text-(--app-theme-sub)"
                        }`}
                    >
                        {feedback.message}
                    </p>
                )}

                <section className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 shadow-sm sm:p-5">
                    <div className="flex items-center gap-2 text-(--app-theme-sub)">
                        <Store size={20} aria-hidden="true" />
                        <h2 className="text-xl font-bold">店舗の基本情報</h2>
                    </div>
                    <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                        店舗名
                        <input
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            maxLength={50}
                            required
                            className="h-12 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <label className="grid gap-2 text-sm font-semibold text-(--text-color-sub)">
                        説明
                        <textarea
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                            maxLength={200}
                            required
                            rows={4}
                            className="rounded-lg border border-(--container-background-sub)/60 bg-(--background) p-3 text-base font-normal text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                        />
                    </label>
                    <Button
                        type="button"
                        disabled={!name.trim() || !description.trim() || saveStore.waiting || (name.trim() === store.name && description.trim() === store.description)}
                        onClick={saveStore.request}
                        className="flex h-11 items-center justify-center gap-2 self-end rounded-lg bg-(--app-theme) px-5 font-bold text-(--app-theme-text) disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Save size={18} aria-hidden="true" />
                        {saveStore.waiting ? "保存中..." : "保存"}
                    </Button>
                </section>

                <section className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 bg-(--container-background) p-4 shadow-sm sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-(--app-theme-sub)">
                            <Users size={20} aria-hidden="true" />
                            <h2 className="text-xl font-bold">スタッフ管理</h2>
                        </div>
                        <span className="rounded-full bg-(--app-theme-background) px-3 py-1.5 text-sm font-semibold text-(--app-theme-text)">
                            {staffs.length}名
                        </span>
                    </div>
                    <form
                        className="flex flex-col gap-3 sm:flex-row sm:items-end"
                        onSubmit={(event) => {
                            event.preventDefault()
                            if (email.trim()) addStaff.request(email.trim())
                        }}
                    >
                        <label className="grid flex-1 gap-2 text-sm font-semibold text-(--text-color-sub)">
                            メールアドレス
                            <input
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                placeholder="staff@example.com"
                                required
                                className="h-12 w-full rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-base font-normal text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                            />
                        </label>
                        <Button
                            type="submit"
                            disabled={!email.trim() || addStaff.waiting}
                            className="flex h-12 items-center justify-center gap-2 rounded-lg bg-(--app-theme) px-5 font-bold text-(--app-theme-text) disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <MailPlus size={18} aria-hidden="true" />
                            {addStaff.waiting ? "追加中..." : "スタッフを追加"}
                        </Button>
                    </form>

                    {staffs.length === 0 ? (
                        <p className="rounded-lg border border-(--container-background-sub)/50 p-4 text-sm text-(--text-color-sub)">
                            登録されているスタッフはいません。
                        </p>
                    ) : (
                        <div className="flex flex-col gap-2">
                            {staffs.map((staff) => (
                                <StaffRow
                                    key={staff.id}
                                    storeId={storeId}
                                    staff={staff}
                                    onUpdated={(isOwner) => updateStaff(staff.id, isOwner)}
                                    onRemoved={() => removeStaff(staff.id)}
                                    onFeedback={setFeedback}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </AppLayout>
    )
}

type StaffRowProps = {
    storeId: string,
    staff: AppDB_Types["staff"]["edit"],
    onUpdated: (isOwner: boolean) => void,
    onRemoved: () => void,
    onFeedback: (feedback: Feedback) => void
}

function StaffRow({ storeId, staff, onUpdated, onRemoved, onFeedback }: StaffRowProps) {
    const [isOwner, setIsOwner] = useState(staff.isOwner)

    const update = useAPI(async (nextIsOwner: boolean) => {
        const res = await API_Client.store.staff.update(storeId, staff.id, { isOwner: nextIsOwner })
        if (!res?.body.success) {
            onFeedback({ kind: "error", message: "スタッフの権限を変更できませんでした。" })
            return
        }

        setIsOwner(nextIsOwner)
        onUpdated(nextIsOwner)
        onFeedback({ kind: "success", message: "スタッフの権限を更新しました。" })
    })

    const remove = useAPI(async () => {
        const res = await API_Client.store.staff.remove(storeId, staff.id)
        if (!res?.body.success) {
            onFeedback({ kind: "error", message: "スタッフを削除できませんでした。" })
            return
        }

        onRemoved()
        onFeedback({ kind: "success", message: "スタッフを削除しました。" })
    })

    return (
        <div className="flex flex-col gap-4 rounded-xl border border-(--container-background-sub)/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
                <p className="break-all font-semibold text-(--app-theme-sub)">{staff.userId}</p>
                <p className="mt-1 text-xs text-(--text-color-sub)">スタッフID: {staff.id}</p>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
                <label className="flex items-center gap-2 text-sm font-semibold text-(--text-color-sub)">
                    役割
                    <select
                        value={isOwner ? "owner" : "staff"}
                        disabled={update.waiting}
                        onChange={(event) => update.request(event.target.value === "owner")}
                        className="h-10 rounded-lg border border-(--container-background-sub)/60 bg-(--background) px-3 text-(--text-color) outline-none focus:border-(--app-theme) focus:ring-2 focus:ring-(--app-theme)/20"
                    >
                        <option value="staff">スタッフ</option>
                        <option value="owner">オーナー</option>
                    </select>
                </label>
                <Button
                    type="button"
                    disabled={remove.waiting}
                    onClick={remove.request}
                    aria-label={`${staff.userId}を削除`}
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--error)/25 text-(--error) transition-colors hover:bg-(--error)/5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Trash2 size={18} aria-hidden="true" />
                </Button>
            </div>
        </div>
    )
}
