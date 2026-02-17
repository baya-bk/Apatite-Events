import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="bg-white shadow-md py-4">
            <div className="container mx-auto flex justify-between items-center px-4">
                <Link href="/" className="text-2xl font-bold text-blue-600">
                    Apatite Events
                </Link>
                <div className="space-x-6">
                    <Link href="/events" className="hover:text-blue-600">Events</Link>
                    <Link href="/gallery" className="hover:text-blue-600">Gallery</Link>
                    <Link href="/contact" className="hover:text-blue-600">Contact</Link>
                </div>
            </div>
        </nav>
    );
}
