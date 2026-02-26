"use client";

import Link from 'next/link';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { NavLink } from "@/constants/navigation";

interface DesktopNavProps {
    navLinks: NavLink[];
    isLight: boolean;
}

const desktopLinkBase =
    "bg-transparent text-neutralLight hover:bg-transparent hover:text-brand-gold focus:bg-transparent text-[0.95rem] font-medium p-0 h-auto";

const desktopTriggerCls = cn(
    desktopLinkBase,
    "data-[state=open]:bg-transparent data-[state=open]:text-brand-gold"
);

const desktopPlainCls = cn(desktopLinkBase, "opacity-90 hover:opacity-100 transition-all");

export function DesktopNav({ navLinks, isLight }: DesktopNavProps) {
    return (
        <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-[20px]">
                {navLinks.map((link) => (
                    <NavigationMenuItem key={link.name}>
                        {link.subLinks ? (
                            <>
                                <NavigationMenuTrigger className={cn(
                                    desktopTriggerCls,
                                    "transition-colors duration-500 ease-in-out",
                                    isLight ? "text-brand-emerald data-[state=open]:text-brand-goldDark hover:text-brand-goldDark" : ""
                                )}>
                                    {link.name}
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <ul className="grid w-[160px] gap-1 p-2 bg-brand-emerald border-none">
                                        {link.subLinks.map((sub) => (
                                            <li key={sub.name}>
                                                <NavigationMenuLink asChild>
                                                    <Link
                                                        href={sub.href}
                                                        className="block py-2 px-2 text-[0.85rem] text-neutralLight hover:text-brand-gold transition-colors no-underline rounded-sm hover:bg-white/5"
                                                    >
                                                        {sub.name}
                                                    </Link>
                                                </NavigationMenuLink>
                                            </li>
                                        ))}
                                    </ul>
                                </NavigationMenuContent>
                            </>
                        ) : (
                            <NavigationMenuLink asChild>
                                <Link
                                    href={link.href}
                                    className={cn(
                                        desktopPlainCls,
                                        "transition-colors duration-500 ease-in-out",
                                        isLight ? "text-brand-emerald hover:text-brand-goldDark" : ""
                                    )}
                                >
                                    {link.name}
                                </Link>
                            </NavigationMenuLink>
                        )}
                    </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    );
}
