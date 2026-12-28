import { Link } from "react-router-dom";

const Footer = () => {

    return(
        <footer className="mt-24 bg-ink text-cream">
            <div className="max-w-3xl mx-auto px-6 py-14 text-center">
                <div className="inline-block bg-cream rounded-3xl px-6 py-3">
                    <img
                        src="/images/logo.png"
                        alt="Mary Washburn"
                        className="h-20 w-auto"
                    />
                </div>
                <p className="mt-2">Notes from a mom of two on using AI agents.</p>
                <div className="flex justify-center gap-6 mt-6 font-display italic font-bold uppercase">
                    <Link to="/" className="hover:underline underline-offset-4">Home</Link>
                    <Link to="/blog" className="hover:underline underline-offset-4">Blog</Link>
                </div>
                <p className="mt-8 text-sm text-cream/70">© {new Date().getFullYear()} Mary Washburn</p>
            </div>
        </footer>
    )
}

export default Footer;
