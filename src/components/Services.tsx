import Link from 'next/link';

export default function Services() {
    return (
        <section id="services" className="py-[100px] md:py-[150px] px-5 md:px-[50px] bg-services-bg text-brand-emerald">
            <div className="max-w-[1400px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 mb-20 items-center">
                    <div>
                        <h2 className="font-heading text-6xl md:text-7xl lg:text-9xl text-brand-emerald uppercase tracking-tight">
                            Services<span className="text-3xl md:text-5xl align-super ml-2 font-sans font-light opacity-50">&trade;</span>
                        </h2>
                    </div>
                    <div>
                        <p className="font-sans text-xl md:text-2xl text-brand-emerald/80 leading-relaxed font-light italic">
                            We have engineered a tripartite system to cover every dimension of the modern creative experience.
                        </p>
                    </div>
                </div>

                <div className="w-full h-[1px] bg-brand-emerald/10 mb-20"></div>

                <div className="flex flex-col gap-24">
                    {/* Service Item 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                        <div className="md:col-span-5 flex items-start">
                            <h3 className="font-heading text-4xl lg:text-5xl uppercase text-brand-emerald tracking-wide flex items-center gap-4">
                                <span className="font-special text-brand-goldDark">APATITE</span>
                                STUDIOS<span className="text-xl align-super ml-1 font-sans font-light opacity-50">&trade;</span>
                            </h3>
                        </div>
                        <div className="md:col-span-7 flex flex-col gap-6">
                            <h4 className="font-sans font-bold text-3xl text-brand-emerald">Design at Higher Resolution.</h4>
                            <p className="font-sans text-brand-emerald/70 leading-relaxed text-lg font-medium">
                                From intimate ceremonies to grand gala celebrations, we curate every detail with timeless elegance. We architect visual systems to deliver unforgettable moments. We replace "generic" with "signature".
                            </p>
                            <Link href="/events/weddings" className="text-brand-goldDark hover:text-brand-emerald uppercase tracking-wider text-sm font-semibold w-max transition-colors">
                                Explore
                            </Link>
                        </div>
                    </div>

                    {/* Service Item 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                        <div className="md:col-span-5 flex items-start">
                            <h3 className="font-heading text-4xl lg:text-5xl uppercase text-brand-emerald tracking-wide flex items-center gap-4">
                                <span className="font-special text-brand-goldDark">APATITE</span>
                                DIGITAL<span className="text-xl align-super ml-1 font-sans font-light opacity-50">&trade;</span>
                            </h3>
                        </div>
                        <div className="md:col-span-7 flex flex-col gap-6">
                            <h4 className="font-sans font-bold text-3xl text-brand-emerald">The Pulse of Culture.</h4>
                            <p className="font-sans text-brand-emerald/70 leading-relaxed text-lg font-medium">
                                Sophisticated corporate events that reflect your brand's excellence and foster meaningful connections. We focus on building communities, not just customer lists. This is where high-level strategy meets the speed of culture.
                            </p>
                            <Link href="/events/corporate" className="text-brand-goldDark hover:text-brand-emerald uppercase tracking-wider text-sm font-semibold w-max transition-colors">
                                Explore
                            </Link>
                        </div>
                    </div>

                    {/* Service Item 3 */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                        <div className="md:col-span-5 flex items-start">
                            <h3 className="font-heading text-4xl lg:text-5xl uppercase text-brand-emerald tracking-wide flex items-center gap-4">
                                <span className="font-special text-brand-goldDark">APATITE</span>
                                LABS<span className="text-xl align-super ml-1 font-sans font-light opacity-50">&trade;</span>
                            </h3>
                        </div>
                        <div className="md:col-span-7 flex flex-col gap-6">
                            <h4 className="font-sans font-bold text-3xl text-brand-emerald">Inventing the Next.</h4>
                            <p className="font-sans text-brand-emerald/70 leading-relaxed text-lg font-medium">
                                Exclusive private gatherings tailored to your unique style, ensuring a truly personal experience. We combine our expertise to deliver moments that transcend the ordinary.
                            </p>
                            <Link href="/events/private" className="text-brand-goldDark hover:text-brand-emerald uppercase tracking-wider text-sm font-semibold w-max transition-colors">
                                Explore
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
