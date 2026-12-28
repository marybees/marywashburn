import { Link } from "react-router-dom";
import { Wave } from "./ui";

const Footer = () => {

    return(
        <footer className="mt-24">
            <Wave className="text-terracotta" />
            <div className="bg-terracotta text-cream">
                <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <p className="font-script text-3xl">Thanks for stopping by.</p>
                        <p className="font-display text-4xl uppercase mt-1">Mary Washburn</p>
                    </div>
                    <div className="flex gap-6 uppercase tracking-[0.2em] text-xs font-medium">
                        <Link to="/" className="hover:underline underline-offset-4">Home</Link>
                        <Link to="/blog" className="hover:underline underline-offset-4">Blog</Link>
                    </div>
                </div>
                <p className="max-w-6xl mx-auto px-6 pb-8 text-sm text-cream/80">
                    © {new Date().getFullYear()} Mary Washburn
                </p>
            </div>
        </footer>
    )
}

export default Footer;
