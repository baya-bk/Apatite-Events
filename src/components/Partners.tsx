export default function Partners() {
    // Top tier partners
    const primaryPartners = [
        { name: "Cactus", logo: "cactus" },
        { name: "Elevate", logo: "elevate" },
        { name: "Prologue", logo: "prologue" },
        { name: "Burson", logo: "Burson" },
    ];

    // Second tier partners
    const secondaryPartners = [
        "Heineken", "Coca-Cola", "BetKing", "54 CAPITAL", "DStv", "BOEING", "Unilever",
        "Nestle", "DKT", "Hilton", "HYATT REGENCY", "SHERATON", "Radisson BLU",
        "ETHIOPIAN", "JTI", "MIDROC", "Dashen Bank", "Bank of Abyssinia", "BGI",
        "SOFI", "Sprite", "NOVIDA", "Shola Milk", "PEPSI", "Mirinda", "7up"
    ];

    return (
        <section className="py-[100px] px-5 md:px-[50px] bg-transparent">
            <div className="max-w-[1400px] mx-auto border-t border-b border-neutralLight/20 py-[80px]">

                {/* Primary Partners Row */}
                <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 mb-16">
                    {primaryPartners.map((partner, i) => (
                        <div key={i} className="opacity-60 hover:opacity-100 transition-opacity duration-300">
                            <span className="font-heading text-3xl md:text-5xl font-bold text-neutralLight tracking-tighter lowercase">
                                {partner.logo}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Secondary Partners Grid */}
                <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-12 opacity-50">
                    {secondaryPartners.map((partner, i) => (
                        <div key={i} className="hover:opacity-100 transition-opacity duration-300">
                            <span className="font-sans text-lg md:text-xl font-medium text-neutralLight whitespace-nowrap">
                                {partner}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
