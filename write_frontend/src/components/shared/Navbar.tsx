import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <nav className="h-14 flex items-center justify-between">
            <Link to="/" className="text-lg font-bold">
                Write.
            </Link>

            <div className="hidden md:flex text-sm space-x-6 items-center">
                <Link to="/">Home</Link>
                <Link to="/">Features</Link>
                <Link to="/">Pricing</Link>
                <Link to="/">Blog</Link>
            </div>

            <div className="hidden md:block">
                <Button>Get Started</Button>
            </div>

            <button
                onClick={() => setOpen((p) => !p)}
                className="md:hidden"
            >
                <Menu size={22} />
            </button>

            {open && (
                <div className="absolute top-14 left-0 w-full bg-white border-b shadow-md md:hidden">
                    <div className="flex flex-col px-4 py-3 space-y-3 text-sm">
                        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
                        <Link to="/" onClick={() => setOpen(false)}>Features</Link>
                        <Link to="/" onClick={() => setOpen(false)}>Pricing</Link>
                        <Link to="/" onClick={() => setOpen(false)}>Blog</Link>

                        <Button className="mt-2 w-full" onClick={() => setOpen(false)}>
                            Get Started
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
