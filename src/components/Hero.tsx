"use client";

import Link from 'next/link';
import Beams from './Beams';

export default function Hero() {
    const hasVideo = false; // Set to true to use video, false for Beams background
    return (
        <section className="min-h-screen relative flex items-center px-[20px] md:px-[50px] overflow-hidden pt-[180px] pb-[100px]">
            <div
                className="absolute top-0 left-0 w-full h-[120%] -z-10 will-change-transform"
                data-scroll
                data-scroll-speed="-0.4"
            >
                {/* Advanced Overlay: Gradient + Noise/Texture effect */}
                <div className="absolute inset-0 bg-black/60 z-20" />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-black/40 z-20" />
                <div
                    className="absolute inset-0 z-20 opacity-[0.03] pointer-events-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
                />
                <video
                    // src="https://res.cloudinary.com/dclmn9te7/video/upload/v1772021986/apatite-hero-bg_j60yp4.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                />
                {hasVideo ? (
                    <video
                        src="https://res.cloudinary.com/dclmn9te7/video/upload/v1772021986/apatite-hero-bg_j60yp4.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                ) : (
                    <div className="absolute inset-0 w-full h-full">
                        <Beams
                            beamWidth={2}
                            beamHeight={30}
                            beamNumber={20}
                            lightColor="#40ab7fff"
                            speed={2}
                            noiseIntensity={1.75}
                            scale={0.2}
                            rotation={30}
                        />
                    </div>
                )}
            </div>

            <div
                className="max-w-[900px] z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-both"
                data-scroll
                data-scroll-speed="0.5"
            >
                <h1 className="font-heading text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.1] uppercase font-normal text-neutralLight mb-8 tracking-[0.1em]">
                    Defining how <span className="text-white block">celebrations</span> move, scale, & <span className="text-white block">express
                        themselves</span>
                    <span className="font-special font-light normal-case text-[0.8em] block mt-4 text-neutralLight/90">across modern media.</span>
                </h1>

                <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] text-gray-300 font-normal mb-[4rem]">
                    Welcome to our website.
                </h2>

                <p className="text-gray-400 text-[1.1rem] mb-6 uppercase tracking-[2px]">
                    Crafting the<br />Legacy™
                </p>

                <Link
                    href="/portfolio"
                    className="bg-transparent text-neutralLight py-[15px] px-[35px] border border-white/20 inline-block text-[1rem] tracking-[2px] transition-all hover:border-neutralLight hover:bg-white/5 no-underline uppercase"
                >
                    OUR PORTFOLIO™
                </Link>
            </div>

            <div className="absolute bottom-[30px] left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-10 text-neutralLight">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
            </div>
        </section>
    );
}
