"use client";

import { API_Client } from "@/app/api/app/client";
import type { AppDB_Types } from "@/libs/db";
import { Button } from "@/libs/element/button";
import { Loading } from "@/libs/element/loading";
import { useAPI } from "@/libs/element/state/useAPI";
import { Suspense, use, useState } from "react";

type Props = {
    languages: Promise<AppDB_Types["language"]["model"][]>,
}

export function Editor_Language({ languages }: Props) {
    return (
        <Suspense fallback={<Loading />}>
            <LanguageManager languages={languages} />
        </Suspense>
    )
}

function LanguageManager({ languages }: Props) {
    const initialLanguages = use(languages);
    const [allLanguages, setAllLanguages] = useState(initialLanguages);
    const [newLanguage, setNewLanguage] = useState("");
    const [error, setError] = useState<string>();

    const add = useAPI(async () => {
        setError(undefined);
        const name = newLanguage.trim();
        if (!name) {
            setError("言語名を入力してください。");
            return;
        }
        const response = await API_Client.language.add(name);
        if (!response || !response.body.success) {
            setError("言語を追加できませんでした。時間をおいて再度お試しください。");
            return;
        }

        const language = response.body.data;
        setAllLanguages((current) => [...current, language]);
        setNewLanguage("");
    });

    return (
        <div className="flex flex-col gap-6">
            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="mb-3 text-base font-semibold text-gray-900">言語を追加</h2>
                <input
                    aria-label="言語名"
                    className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
                    maxLength={16}
                    onChange={(event) => setNewLanguage(event.target.value)}
                    placeholder="言語名"
                    required
                    value={newLanguage}
                />
                <Button
                    className="rounded-md bg-gray-900 px-4 py-2 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={add.waiting || newLanguage.trim().length === 0}
                    type="submit"
                    onClick={() => add.request()}
                >
                    {add.waiting ? "追加中..." : "追加"}
                </Button>
                {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}
            </section>

            <section className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                <h2 className="mb-3 text-base font-semibold text-gray-900">登録済みの言語</h2>
                {allLanguages.length === 0 ? (
                    <p className="text-sm text-gray-600">登録されている言語はありません。</p>
                ) : (
                    <ul className="flex flex-col gap-3">
                        {allLanguages.map((language) => (
                            <LanguageRow
                                key={language.id}
                                language={language}
                                onRemoved={(id) => setAllLanguages((current) => current.filter((item) => item.id !== id))}
                                onUpdated={(id, name) => setAllLanguages((current) =>
                                    current.map((item) => item.id === id ? { ...item, name } : item)
                                )}
                            />
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}

type LanguageRowProps = {
    language: AppDB_Types["language"]["model"],
    onUpdated: (id: string, name: string) => void,
    onRemoved: (id: string) => void
}

function LanguageRow({ language, onUpdated, onRemoved }: LanguageRowProps) {
    const [name, setName] = useState(language.name);
    const [error, setError] = useState<string>();

    const update = useAPI(async () => {
        setError(undefined);
        const response = await API_Client.language.update(language.id, name.trim());
        if (!response || !response.body.success) {
            setError("言語を更新できませんでした。時間をおいて再度お試しください。");
            return;
        }

        onUpdated(language.id, name.trim());
    });

    const remove = useAPI(async () => {
        setError(undefined);
        const response = await API_Client.language.remove(language.id);
        if (!response || !response.body.success) {
            setError("言語を削除できませんでした。使用中の言語は削除できない場合があります。");
            return;
        }

        onRemoved(language.id);
    });

    return (
        <li className="rounded-md border border-gray-200 p-3">
            <div className="flex flex-col gap-3 sm:flex-row">
                <input
                    aria-label={`${name}の言語名`}
                    className="min-w-0 flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
                    maxLength={16}
                    onChange={(event) => setName(event.target.value)}
                    required
                    value={name}
                />
                <div className="flex gap-2">
                    <Button
                        className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={update.waiting || remove.waiting || !name.trim() || name.trim() === language.name}
                        onClick={() => update.request()}
                        type="button"
                    >
                        {update.waiting ? "保存中..." : "保存"}
                    </Button>
                    <Button
                        className="rounded-md border border-red-300 px-3 py-2 text-sm text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={update.waiting || remove.waiting}
                        onClick={() => {
                            if (window.confirm(`「${language.name}」を削除しますか？`)) {
                                remove.request();
                            }
                        }}
                        type="button"
                    >
                        {remove.waiting ? "削除中..." : "削除"}
                    </Button>
                </div>
            </div>
            {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
        </li>
    )
}