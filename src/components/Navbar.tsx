"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { List, X, CaretDown } from '@phosphor-icons/react';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

/* ── data ─────────────────────────────────────────────── */

type NavLink = {
    name: string;
    href: string;
    subLinks?: { name: string; href: string }[];
};

const navLinks: NavLink[] = [
    { name: "Home", href: "/" },
    {
        name: "Events",
        href: "/events",
        subLinks: [
            { name: "Weddings", href: "/events/weddings" },
            { name: "Corporate", href: "/events/corporate" },
            { name: "Private", href: "/events/private" },
        ],
    },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
];

/* ── shared styles ────────────────────────────────────── */

const desktopLinkBase =
    "bg-transparent text-neutralLight hover:bg-transparent hover:text-brand-gold focus:bg-transparent text-[0.95rem] font-medium p-0 h-auto";

const desktopTriggerCls = cn(
    desktopLinkBase,
    "data-[state=open]:bg-transparent data-[state=open]:text-brand-gold"
);

const desktopPlainCls = cn(desktopLinkBase, "opacity-90 hover:opacity-100 transition-all");

/* ── logo (stable — declared outside the component) ──── */

function Logo({ hidden }: { hidden?: boolean }) {
    return (
        <div className={cn(
            "transition-opacity duration-300",
            hidden ? "opacity-0 pointer-events-none" : "opacity-100"
        )}>
            <Link href="/" className="flex items-center gap-0.5 text-neutralLight font-medium no-underline">
                <Image src="/logo4-01-01.svg" alt="Apatite Events Logo Mark" width={64} height={64} className="w-12 h-12 md:w-16 md:h-16 object-contain" priority />
                <Image src="/logo3-01.svg" alt="Apatite Events Logo Text" width={180} height={40} className="w-auto h-6 md:h-8 object-contain" priority />
            </Link>
        </div>
    );
}

/* ── component ────────────────────────────────────────── */

export default function Navbar() {
    const pathname = usePathname();
    const isHomepage = pathname === "/";
    const [scrolled, setScrolled] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [expandedLinks, setExpandedLinks] = useState<string[]>([]);

    // scroll effect
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // auto-close sidebar when viewport crosses md breakpoint
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)');
        const onChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                setIsSheetOpen(false);
                setExpandedLinks([]);
            }
        };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const toggleLink = useCallback((name: string) => {
        setExpandedLinks(prev =>
            prev.includes(name) ? prev.filter(l => l !== name) : [...prev, name]
        );
    }, []);

    const handleSheetChange = useCallback((open: boolean) => {
        setIsSheetOpen(open);
        if (!open) setExpandedLinks([]);
    }, []);

    const closeSheet = useCallback(() => setIsSheetOpen(false), []);

    // dynamic sidebar offset — account for announcement bar on homepage
    const sidebarTop = isHomepage ? "top-[54px] h-[calc(100vh-54px)]" : "top-0 h-screen";

    return (
        <div
            className={cn(
                "relative w-full transition-all duration-300 py-5 px-5 md:px-[50px]",
                isSheetOpen ? "bg-transparent" : (scrolled ? "bg-brand-emerald/70 backdrop-blur-[10px] py-[3px]" : "bg-transparent")
            )}
        >
            <div className="flex justify-between items-center w-full">

                {/* Left side: mobile trigger + logo */}
                <div className="flex items-center gap-3">
                    {/* ── Mobile Trigger ── */}
                    <Sheet open={isSheetOpen} onOpenChange={handleSheetChange}>
                        <SheetTrigger asChild>
                            <button
                                className="md:hidden text-neutralLight outline-none relative w-7 h-7"
                                aria-label="Open menu"
                            >
                                <List size={28} weight="thin" />
                            </button>
                        </SheetTrigger>

                        <SheetContent
                            side="left"
                            className={cn("bg-brand-emerald border-none text-neutralLight w-full max-w-[200px] p-0", sidebarTop)}
                            showCloseButton={false}
                        >
                            {/* In-place close button (aligned with burger) */}
                            <div className="absolute top-5 left-5">
                                <button
                                    onClick={closeSheet}
                                    className="text-neutralLight outline-none w-7 h-7 flex items-center justify-center transition-all duration-300 hover:text-brand-gold"
                                    aria-label="Close menu"
                                >
                                    <X size={28} weight="thin" />
                                </button>
                            </div>

                            <nav className="flex flex-col py-4 pt-16">
                                {navLinks.map((link) => {
                                    const isExpanded = expandedLinks.includes(link.name);
                                    return (
                                        <div key={link.name} className="flex flex-col">
                                            <div className="flex items-center justify-between px-5 py-3 hover:bg-white/5 transition-colors">
                                                <Link
                                                    href={link.href}
                                                    className="text-sm font-normal tracking-wide flex-grow"
                                                    onClick={() => !link.subLinks && closeSheet()}
                                                >
                                                    {link.name}
                                                </Link>
                                                {link.subLinks && (
                                                    <button
                                                        onClick={() => toggleLink(link.name)}
                                                        className="p-1.5 ml-2 text-neutralLight/60 hover:text-brand-gold transition-transform"
                                                        aria-expanded={isExpanded}
                                                    >
                                                        <CaretDown
                                                            size={16}
                                                            weight="bold"
                                                            className={cn("transition-transform duration-300", isExpanded && "rotate-180")}
                                                        />
                                                    </button>
                                                )}
                                            </div>

                                            {link.subLinks && (
                                                <div className={cn(
                                                    "flex flex-col bg-black/10 overflow-hidden transition-all duration-300",
                                                    isExpanded ? "max-h-[500px] py-1" : "max-h-0"
                                                )}>
                                                    {link.subLinks.map((sub) => (
                                                        <Link
                                                            key={sub.name}
                                                            href={sub.href}
                                                            className="px-8 py-2 text-xs opacity-70 hover:opacity-100 hover:text-brand-gold transition-all"
                                                            onClick={closeSheet}
                                                        >
                                                            {sub.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </nav>

                            <div className="mt-auto p-5 border-t border-white/5">
                                <p className="text-[0.6rem] uppercase tracking-[0.2em] opacity-40 mb-2">Contact Us</p>
                                <Link href="/contact" className="text-brand-gold text-xs font-medium" onClick={closeSheet}>
                                    Let&apos;s start your journey →
                                </Link>
                            </div>
                        </SheetContent>
                    </Sheet>

                    <Logo hidden={isSheetOpen} />
                </div>

                {/* ── Desktop Navigation (right side) ── */}
                <NavigationMenu className="hidden md:flex">
                    <NavigationMenuList className="gap-[20px]">
                        {navLinks.map((link) => (
                            <NavigationMenuItem key={link.name}>
                                {link.subLinks ? (
                                    <>
                                        <NavigationMenuTrigger className={desktopTriggerCls}>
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
                                        <Link href={link.href} className={desktopPlainCls}>
                                            {link.name}
                                        </Link>
                                    </NavigationMenuLink>
                                )}
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </div>
    );
}

