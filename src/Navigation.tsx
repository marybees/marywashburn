import { Link } from "react-router-dom";

const Navigation = () => {

    return(
        <nav className="flex gap-6 px-6 py-4">
            <Link to="/" className="font-semibold hover:underline">Home</Link>
            <Link to="/blog" className="hover:underline">Blog</Link>
        </nav>
    )
}

export default Navigation;
