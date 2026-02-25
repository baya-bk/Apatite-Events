"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AnnouncementBar() {
    const pathname = usePathname();
    if (pathname !== "/") return null;

    return (
        <div className="bg-brand-emerald py-2.5 px-5 flex justify-center items-center gap-5 relative z-[1000]">
            <p className="text-[0.9rem] tracking-[0.05em] text-neutralLight">
                Making You Luxurious™
            </p>
            <Link
                href="/contact"
                className="bg-transparent border border-neutralLight text-neutralLight py-1.5 px-4 text-[0.85rem] cursor-pointer transition-all duration-300 no-underline uppercase tracking-[1px] hover:bg-neutralLight hover:text-black"
            >
                Let&apos;s Talk
            </Link>
        </div>
    );
}
