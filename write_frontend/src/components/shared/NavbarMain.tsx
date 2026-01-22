import { Link, useNavigate } from "react-router-dom";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { LogOut, Plus } from "lucide-react";
import { toast } from "sonner";

const NavbarMain = () => {
    const router = useNavigate();
    const authenticated = !!localStorage.getItem("access-token");
    const handleLogout = () => {
        if (!authenticated) return;
        localStorage.removeItem("access-token");
        toast.success("Logged out");
        router("/");
    };
    return (
        <nav className=" h-14 flex items-center justify-between">
            <Link to={"/"} className="text-lg   font-bold">
                Write.
            </Link>
            <div className="flex flex-1 mx-10">
                <Input className=" px-4" placeholder="Search Blogs.... " />
            </div>
            {authenticated ? (
                <div className="flex items-center gap-4">
                    <Button className="cursor-pointer" onClick={() => router("/create")}>
                        <Plus />
                        Create a blog
                    </Button>
                    <Button
                        onClick={handleLogout}
                        variant={"secondary"}
                        className="hover:cursor-pointer"
                    >
                        <LogOut />
                        Logout
                    </Button>
                </div>
            ) : (
                <div className="space-x-4  ">
                    <Button onClick={() => router("/login")}>Login</Button>
                    <Button onClick={() => router("/register")} variant={"secondary"}>
                        Create Account
                    </Button>
                </div>
            )}
        </nav>
    );
};

export default NavbarMain;
