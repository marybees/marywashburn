import { Link, NavLink } from "react-router-dom";

const links = [
    { to: "/", label: "Home" },
    { to: "/blog", label: "Blog" },
];

const Navigation = () => {

    return(
        <header className="px-4 pt-4">
            <nav className="max-w-6xl mx-auto bg-blush rounded-full flex items-center justify-between px-6 py-3">
                <Link to="/" className="font-display text-2xl uppercase tracking-wide">
                    Mary Washburn
                </Link>
                <div className="flex gap-6">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end
                            className={({ isActive }) =>
                                `uppercase tracking-[0.2em] text-xs font-medium ${isActive ? "underline underline-offset-4" : "hover:underline underline-offset-4"}`
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </header>
    )
}

export default Navigation;
