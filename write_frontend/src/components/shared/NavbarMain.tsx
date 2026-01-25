import { Link } from "react-router-dom";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

interface NavbarProps {
    onSearch: (query: string) => void;
}

const NavbarMain: React.FC<NavbarProps> = () => {

    return (
        <nav className=" h-14 flex items-center justify-between">
            <Link to={"/"} className="text-lg   font-bold">
                Write.
            </Link>
            <div className="flex flex-1 mx-10">
                <Input className=" px-4" placeholder="Search Blogs.... " />
            </div>


            <div className="space-x-4  ">
                <Button >Login</Button>
                <Button  >
                    Create Account
                </Button>
            </div>

        </nav>
    );
};

export default NavbarMain;
