import React from 'react';

export default function About() {
    return (
        <section className="py-[100px] px-5 md:px-[50px] bg-brand-emerald text-neutralLight">
            <div className="max-w-[1400px] mx-auto">
                {/* Brand Logo or Mark Placeholder (optional based on image, maybe an Apatite mark) */}
                <div className="mb-12">
                    <span className="font-heading text-3xl font-bold tracking-widest uppercase text-brand-gold">Apatite®</span>
                </div>

                <div className="mb-16">
                    <h2 className="font-sans text-4xl md:text-5xl lg:text-7xl font-light leading-tight w-full lg:w-4/5 text-neutralLight">
                        We bring brands, stories, and experiences to life through <span className="text-brand-gold font-medium">Art, Design, & Technology.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
                    <div>
                        <p className="font-sans text-lg md:text-xl text-neutralLight/70 leading-relaxed">
                            We’re a standard-driven, creative company. We have been building a home for Ethiopia's most talented dreamers, makers, and doers in a collaborative, free culture that breeds partnership and creative ambition. At our core, we exist to find creative opportunity in every challenge, not just to think, but to make, and ultimately put extraordinary things into the world.
                        </p>
                    </div>
                    <div>
                        <p className="font-sans text-lg md:text-xl text-neutralLight/70 leading-relaxed">
                            We understand the importance of staying ahead of the curve in this fast-paced technological era. Our youthful perspective allows us to not only embrace cutting-edge advancements but also see their potential to revolutionize the way we operate.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
