import { Link, NavLink } from "react-router-dom";

const links = [
    { to: "/", label: "Home" },
    { to: "/blog", label: "Blog" },
];

const Navigation = () => {

    return(
        <header className="bg-cream border-b border-ink/10">
            <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col items-center gap-3">
                <Link to="/" className="text-center">
                    <span className="block font-display text-3xl md:text-4xl font-light">Mary Washburn</span>
                    <span className="block font-script text-2xl text-terracotta -mt-1">notes from a mom of two</span>
                </Link>
                <nav className="flex gap-8">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end
                            className={({ isActive }) =>
                                `uppercase tracking-[0.25em] text-xs font-medium pb-1 border-b ${isActive ? "border-ink" : "border-transparent hover:border-ink"}`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    )
}

export default Navigation;
