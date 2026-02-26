"use client";

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";
import { navLinks } from "@/constants/navigation";
import { Logo } from "@/components/Logo";
import { MobileNav } from "@/components/Navbar/MobileNav";
import { DesktopNav } from "@/components/Navbar/DesktopNav";

export default function Navbar() {
    const pathname = usePathname();
    const isHomepage = pathname === "/";
    const [scrolled, setScrolled] = useState(false);
    const [isIntersectingLight, setIsIntersectingLight] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);

    // scroll effect
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Intersection Observer — detect when navbar overlaps light sections
    useEffect(() => {
        const servicesSection = document.getElementById('services');
        if (!servicesSection) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsIntersectingLight(entry.isIntersecting),
            { rootMargin: '0px 0px -95% 0px', threshold: 0 }
        );

        observer.observe(servicesSection);
        return () => observer.disconnect();
    }, []);

    // auto-close sidebar when viewport crosses md breakpoint
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)');
        const onChange = (e: MediaQueryListEvent) => {
            if (e.matches) {
                setIsSheetOpen(false);
            }
        };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const handleSheetChange = useCallback((open: boolean) => {
        setIsSheetOpen(open);
    }, []);

    const closeSheet = useCallback(() => setIsSheetOpen(false), []);

    // dynamic sidebar offset — account for announcement bar on homepage
    const sidebarTop = isHomepage ? "top-[54px] h-[calc(100vh-54px)]" : "top-0 h-screen";

    const isLight = isIntersectingLight && scrolled;

    return (
        <nav
            className={cn(
                "relative w-full px-5 md:px-[50px] transition-[background-color,padding,border-color,backdrop-filter] duration-500 ease-in-out z-50",
                isSheetOpen
                    ? "bg-transparent py-5"
                    : scrolled
                        ? isIntersectingLight
                            ? "bg-[#ffffff99] backdrop-blur-[15px] py-[3px] border-b border-brand-emerald/5"
                            : "bg-brand-emerald/70 backdrop-blur-[10px] py-[3px]"
                        : "bg-transparent py-5"
            )}
        >
            <div className="flex justify-between items-center w-full max-w-7xl mx-auto">
                <div className="flex items-center gap-3">
                    <MobileNav
                        isOpen={isSheetOpen}
                        onOpenChange={handleSheetChange}
                        onClose={closeSheet}
                        navLinks={navLinks}
                        sidebarTop={sidebarTop}
                        isLight={isLight}
                    />
                    <Logo hidden={isSheetOpen} isLight={isLight} />
                </div>

                <DesktopNav navLinks={navLinks} isLight={isLight} />
            </div>
        </nav>
    );
}
