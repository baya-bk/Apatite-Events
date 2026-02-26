"use client";

import Link from 'next/link';
import Image from 'next/image';
import { cn } from "@/lib/utils";

interface LogoProps {
    hidden?: boolean;
    isLight?: boolean;
}

export function Logo({ hidden, isLight }: LogoProps) {
    return (
        <div className={cn(
            "transition-opacity duration-500 ease-in-out",
            hidden ? "opacity-0 pointer-events-none" : "opacity-100"
        )}>
            <Link href="/" className="flex items-center gap-0.5 font-medium no-underline relative">
                {/* Logo Mark — stacked pair */}
                <div className="relative w-12 h-12 md:w-16 md:h-16 shrink-0">
                    <Image
                        src="/logo4-01-01.svg"
                        alt="Apatite Events Logo Mark"
                        width={64}
                        height={64}
                        className={cn(
                            "absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ease-in-out will-change-[opacity]",
                            isLight ? "opacity-0" : "opacity-100"
                        )}
                        priority
                    />
                    <Image
                        src="/logo44-01.svg"
                        alt=""
                        width={64}
                        height={64}
                        className={cn(
                            "absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ease-in-out will-change-[opacity]",
                            isLight ? "opacity-100" : "opacity-0"
                        )}
                        priority
                        aria-hidden="true"
                    />
                </div>

                {/* Logo Text — stacked pair */}
                <div className="relative h-6 md:h-8 w-[120px] md:w-[160px] shrink-0">
                    <Image
                        src="/logo3-01.svg"
                        alt="Apatite Events Logo Text"
                        width={180}
                        height={40}
                        className={cn(
                            "absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ease-in-out will-change-[opacity]",
                            isLight ? "opacity-0" : "opacity-100"
                        )}
                        priority
                    />
                    <Image
                        src="/logo44-01-01.svg"
                        alt=""
                        width={180}
                        height={40}
                        className={cn(
                            "absolute inset-0 w-full h-full object-contain transition-opacity duration-500 ease-in-out will-change-[opacity]",
                            isLight ? "opacity-100" : "opacity-0"
                        )}
                        priority
                        aria-hidden="true"
                    />
                </div>
            </Link>
        </div>
    );
}
