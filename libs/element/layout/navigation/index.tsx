import React from "react";
import Link from "next/link";
import { Home, Notebook, QrCode, ShoppingCart, User } from "lucide-react";




export function AppNavigation() {
    return (
        <NavigationContainer>
            <NavigationItem href="/">
                <Home size={30}/>
                Home
            </NavigationItem>
            <NavigationItem href="/cart">
                <ShoppingCart size={30}/>
                Cart
            </NavigationItem>
            <NavigationItem href="/order">
                <Notebook size={30}/>
                Order
            </NavigationItem>
            <NavigationItem href="/verify">
                <QrCode size={30}/>
                Verify
            </NavigationItem>
            <NavigationItem href="/user">
                <User size={30}/>
                User
            </NavigationItem>
        </NavigationContainer>
    )
}




export function NavigationContainer({ className, ...props }: React.JSX.IntrinsicElements["div"]) {
    return (
        <div
            {...props}
            className={[className, "flex gap-1 md:gap-3 py-2 px-6 h-22 justify-center md:justify-start md:flex-col"].join(" ")}
        />
    )
}




export function NavigationItem({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link href={href} className="flex-1 flex flex-col md:flex-row md:p-4 md:gap-2 md:justify-start items-center justify-center rounded-lg md:border border-(--container-background-sub)">
            {children}
        </Link>
    )
}