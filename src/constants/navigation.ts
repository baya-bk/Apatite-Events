export type NavLink = {
    name: string;
    href: string;
    subLinks?: { name: string; href: string }[];
};

export const navLinks: NavLink[] = [
    { name: "Home", href: "/" },
    {
        name: "Events",
        href: "/events",
        subLinks: [
            { name: "Weddings", href: "/events/weddings" },
            { name: "Corporate", href: "/events/corporate" },
            { name: "Private", href: "/events/private" },
        ],
    },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
];
