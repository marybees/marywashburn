import { Link } from "react-router-dom";

const Footer = () => {

    return(
        <footer className="mt-24 bg-sage text-cream">
            <div className="max-w-6xl mx-auto px-6 py-14 text-center">
                <p className="font-script text-4xl">Thanks for stopping by</p>
                <p className="font-display text-3xl font-light mt-2">Mary Washburn</p>
                <div className="flex justify-center gap-8 mt-6 uppercase tracking-[0.25em] text-xs font-medium">
                    <Link to="/" className="hover:underline underline-offset-4">Home</Link>
                    <Link to="/blog" className="hover:underline underline-offset-4">Blog</Link>
                </div>
                <p className="mt-8 text-sm text-cream/80">© {new Date().getFullYear()} Mary Washburn</p>
            </div>
        </footer>
    )
}

export default Footer;
