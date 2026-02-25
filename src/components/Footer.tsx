import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-brand-emerald py-[80px] px-5 md:px-[50px] text-neutralLight pb-[40px] font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[60px] lg:gap-[40px] mb-[60px] max-w-[1400px] mx-auto">
                {/* Brand */}
                {/* Brand */}
                <div className="lg:col-span-2">
                    <Link href="/" className="flex items-center gap-0.5 no-underline mb-6">
                        <Image src="/logo4-01-01.svg" alt="Apatite Events Logo Mark" width={64} height={64} className="w-12 h-12 md:w-16 md:h-16 object-contain" />
                        <Image src="/logo3-01.svg" alt="Apatite Events Logo Text" width={180} height={40} className="w-auto h-7 md:h-9 object-contain" />
                    </Link>
                    <p className="text-[#999] max-w-[300px] text-[1rem]">Crafting unforgettable moments and visual legacies across the
                        globe. Luxury defined by detail.</p>
                </div>

                {/* Nav */}
                <div>
                    <h5 className="font-special uppercase tracking-[2px] text-brand-gold mb-[25px] text-[0.9rem] font-bold">Navigation</h5>
                    <ul className="list-none space-y-3 p-0 m-0">
                        <li><Link href="/" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Home</Link></li>
                        <li><Link href="/events" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Events</Link></li>
                        <li><Link href="/gallery" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Gallery</Link></li>
                        <li><Link href="/contact" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Contact</Link></li>
                    </ul>
                </div>

                {/* Specialties */}
                <div>
                    <h5 className="font-special uppercase tracking-[2px] text-brand-gold mb-[25px] text-[0.9rem] font-bold">Specialties</h5>
                    <ul className="list-none space-y-3 p-0 m-0">
                        <li><Link href="/events/weddings" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Weddings</Link></li>
                        <li><Link href="/events/corporate" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Corporate</Link></li>
                        <li><Link href="/events/private" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Private</Link></li>
                        <li><Link href="/events/luxury" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">Luxury Concierge</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h5 className="font-special uppercase tracking-[2px] text-brand-gold mb-[25px] text-[0.9rem] font-bold">Contact</h5>
                    <ul className="list-none space-y-3 p-0 m-0">
                        <li><a href="mailto:hello@apatite.events" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">hello@apatite.events</a></li>
                        <li><a href="tel:+251123456789" className="text-[#999] hover:text-neutralLight transition-colors duration-300 text-[0.9rem] no-underline">+251 123 456 789</a></li>
                        <li><p className="text-[#999] text-[0.9rem] m-0">Addis Ababa, Ethiopia</p></li>
                    </ul>
                </div>
            </div>

            <div className="pt-[40px] border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[0.85rem] text-[#666] max-w-[1400px] mx-auto">
                <p className="m-0">&copy; {new Date().getFullYear()} Apatite Events®. All rights reserved.</p>
                <div className="flex gap-[20px]">
                    <a href="#" className="text-[#666] hover:text-brand-gold transition-colors duration-300 no-underline">Instagram</a>
                    <a href="#" className="text-[#666] hover:text-brand-gold transition-colors duration-300 no-underline">LinkedIn</a>
                    <a href="#" className="text-[#666] hover:text-brand-gold transition-colors duration-300 no-underline">Pinterest</a>
                    <a href="#" className="text-[#666] hover:text-brand-gold transition-colors duration-300 no-underline">Behance</a>
                </div>
            </div>
        </footer>
    );
}
