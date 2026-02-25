import Image from 'next/image';

export default function Portfolio() {
    return (
        <section className="py-[100px] px-5 md:px-[50px] bg-brand-emerald">
            <div className="mb-[60px] text-neutralLight">
                <p className="font-special text-[1.1rem] text-brand-gold uppercase tracking-[2px]">Our Gallery</p>
                <h2 className="font-heading text-6xl uppercase leading-none mb-2.5">Visual Legacies</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Item 1 */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#021a18] group">
                    <Image
                        src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
                        alt="Wedding"
                        fill
                        className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-[30px] bg-gradient-to-t from-black/80 to-transparent text-neutralLight translate-y-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 flex flex-col justify-end">
                        <p className="font-special text-[1.1rem] text-brand-gold uppercase tracking-[2px] mb-1.5 leading-none">Wedding</p>
                        <h3 className="font-heading text-3xl uppercase leading-none">The Royal Gala</h3>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#021a18] group">
                    <Image
                        src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop"
                        alt="Corporate"
                        fill
                        className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-[30px] bg-gradient-to-t from-black/80 to-transparent text-neutralLight translate-y-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 flex flex-col justify-end">
                        <p className="font-special text-[1.1rem] text-brand-gold uppercase tracking-[2px] mb-1.5 leading-none">Corporate</p>
                        <h3 className="font-heading text-3xl uppercase leading-none">Tech Summit 2024</h3>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#021a18] group">
                    <Image
                        src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop"
                        alt="Party"
                        fill
                        className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-[30px] bg-gradient-to-t from-black/80 to-transparent text-neutralLight translate-y-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 flex flex-col justify-end">
                        <p className="font-special text-[1.1rem] text-brand-gold uppercase tracking-[2px] mb-1.5 leading-none">Private</p>
                        <h3 className="font-heading text-3xl uppercase leading-none">The Emerald Soirée</h3>
                    </div>
                </div>

                {/* Item 4 */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#021a18] group">
                    <Image
                        src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=2070&auto=format&fit=crop"
                        alt="Concert"
                        fill
                        className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-[30px] bg-gradient-to-t from-black/80 to-transparent text-neutralLight translate-y-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 flex flex-col justify-end">
                        <p className="font-special text-[1.1rem] text-brand-gold uppercase tracking-[2px] mb-1.5 leading-none">Exclusive</p>
                        <h3 className="font-heading text-3xl uppercase leading-none">Midnight Symphony</h3>
                    </div>
                </div>
            </div>
        </section>
    );
}
