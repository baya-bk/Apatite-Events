"use client";

import Link from 'next/link';
import { useState, useCallback, useEffect } from 'react';
import { List, X, CaretDown } from '@phosphor-icons/react';
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
    SheetDescription,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { NavLink } from "@/constants/navigation";

interface MobileNavProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    onClose: () => void;
    navLinks: NavLink[];
    sidebarTop: string;
    isLight: boolean;
}

export function MobileNav({
    isOpen,
    onOpenChange,
    onClose,
    navLinks,
    sidebarTop,
    isLight
}: MobileNavProps) {
    const [expandedLinks, setExpandedLinks] = useState<string[]>([]);

    const toggleLink = useCallback((name: string) => {
        setExpandedLinks(prev =>
            prev.includes(name) ? prev.filter(l => l !== name) : [...prev, name]
        );
    }, []);

    // Reset expanded links when sheet closes
    useEffect(() => {
        if (!isOpen) {
            setExpandedLinks([]);
        }
    }, [isOpen]);

    return (
        <Sheet open={isOpen} onOpenChange={onOpenChange}>
            <SheetTrigger asChild>
                <button
                    className={cn(
                        "md:hidden outline-none relative w-7 h-7 transition-colors duration-500 ease-in-out",
                        isLight ? "text-brand-emerald" : "text-neutralLight"
                    )}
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
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">
                    Navigation links for Apatite Events
                </SheetDescription>

                {/* In-place close button (aligned with burger) */}
                <div className="absolute top-5 left-5">
                    <button
                        onClick={onClose}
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
                                        onClick={() => !link.subLinks && onClose()}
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
                                                onClick={onClose}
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
                    <Link href="/contact" className="text-brand-gold text-xs font-medium" onClick={onClose}>
                        Let&apos;s start your journey →
                    </Link>
                </div>
            </SheetContent>
        </Sheet>
    );
}
