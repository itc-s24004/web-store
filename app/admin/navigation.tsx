import { NavigationContainer, NavigationItem } from "@/libs/element/layout/navigation";

export function AdminNavigation() {
    return (
        <NavigationContainer>
            <NavigationItem href={"/admin/top"}>
                トップページ管理
            </NavigationItem>
            <NavigationItem href={"/admin/store"}>
                ストア管理
            </NavigationItem>
            <NavigationItem href={"/admin/user"}>
                ユーザー管理
            </NavigationItem>
        </NavigationContainer>
    )
}