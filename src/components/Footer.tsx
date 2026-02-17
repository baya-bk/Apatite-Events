export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-8 mt-auto">
            <div className="container mx-auto text-center">
                <p>&copy; {new Date().getFullYear()} Apatite Events. All rights reserved.</p>
            </div>
        </footer>
    );
}
