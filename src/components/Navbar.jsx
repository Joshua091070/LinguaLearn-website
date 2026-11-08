import { Link } from "react-router-dom"
import { useState, useEffect } from "react";


export default function Navbar() {
    
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
    

        window.addEventListener("scroll", handleScroll);
    
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    },[]);


    return (

        <nav className="w-full flex justify-center fixed top-2 z-10 transition-all duration-300">
            <div className={`flex justify-around items-center shadow-lg w-1/2 rounded-full p-2 transition-all duration-500 ${scrolled ? "bg-white shadow-lg text-gray-900": "bg-transparent"}`}>
                <a href="/" className="text-2xl font-bold">
                    <span className="text-primary">Lingua</span><span className="text-secondary">Learn</span>
                </a>

                <div className="flex items-center justify-center">
                    <a href="/">Languages</a>
                    <a href="/" className="mx-2">FAQs</a>
                    <a href="/">Pricing</a>
                </div>

                <div className='flex items-center'>
                    <Link to="/auth" className='py-2 px-3 bg-secondary rounded shadow-sm text-white'>Login</Link>
                    <Link to="/auth" className='btn ml-4 ml-4 btn-primary'>SignUp</Link>
                </div>
                

            </div>

            <br />
            <br />
            <hr />
            <br />
            <br />
        </nav>

        // <nav className="bg-white border-b border-slate-200 w-1/2 border-orange-700 m-auto p-8">
        //    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between border-blue-700">

        //     {/* logo */}
        //     <a href="/" className="text-2xl font-bold">
        //         <span className="text-primary">Lingua</span><span className="text-secondary">Learn</span>
        //     </a>

        //     {/* navigation links */}
        //     <div className="hidden md:flex items-center gap-8">
        //         <Link href="/" className="text-text hover:text-primary">Home</Link>
        //         <Link href="/" className="text-text hover:text-primary">Languages</Link>
        //         <Link href="/" className="text-text hover:text-primary">How It Works</Link>
        //         <Link href="/" className="text-text hover:text-primary">Pricing</Link>
        //     </div>

        //     {/* buttons */}
        //     <div className="flex items-center gap-3">
        //         <button to="/register" className="hidden sm:block text-text hover:text-primary">Log In</button>
        //         <button className="bg-primary hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium">Get Started</button>
        //     </div>

        //    </div>

        // </nav>
    )
}