interface SectionProps {
    title: string;
    children: React.ReactNode;
    className?: string;
}

export default function Section({ title, children, className = "" }: SectionProps) {
    return (
        <section className={`py-12 ${className}`}>
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-6 text-center">{title}</h2>
                {children}
            </div>
        </section>
    );
}
