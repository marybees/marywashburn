import { Link, NavLink } from "react-router-dom";

const links = [
    { to: "/", label: "Home" },
    { to: "/blog", label: "Blog" },
];

const Navigation = () => {

    return(
        <header className="px-6 pt-8 pb-6 text-center">
            <Link to="/" className="font-display italic font-extrabold text-4xl md:text-5xl">
                Mary Washburn<span className="text-terracotta">.</span>
            </Link>
            <nav className="flex justify-center gap-3 mt-4">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end
                        className={({ isActive }) =>
                            `border-2 border-ink rounded-full px-4 py-0.5 font-display italic font-bold uppercase ${isActive ? "bg-ink text-cream" : "hover:bg-ink hover:text-cream"}`
                        }
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>
        </header>
    )
}

export default Navigation;
