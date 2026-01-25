import BlogComponent from "@/components/shared/BlogComponent";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Footer from "@/components/shared/Footer";
import { useEffect, useState } from "react";
import { BASE_URL } from "../constants/BaseUrl";
import api from "@/lib/axios";
import type { BlogType } from "@/lib/types";
import { HomeIcon, LogOut, Menu, Plus, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
const Home = () => {
    const [blogs, setBlogs] = useState<BlogType[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const authenticated = !!localStorage.getItem("access-token")
    const [isMobileNavOpen, setisMobileNavOpen] = useState(false)
    const navigate = useNavigate()
    useEffect(() => {
        const fetchAllBlogs = async () => {
            try {
                setLoading(true);
                const res = await api.get(`${BASE_URL}/api/blog/`);
                if (res.data) setBlogs(res.data);
            } finally {
                setLoading(false);
            }
        };
        fetchAllBlogs();
    }, []);
    useEffect(() => {
        const timeout = setTimeout(async () => {
            const res = await api.get(`${BASE_URL}/api/blog/    ?search=${searchTerm}/`)
            console.log(res.data)
        }, 1000);
        return () => {
            clearTimeout(timeout)
        }
    }, [searchTerm])
    let content;

    if (loading) {
        content = (
            <>
                <BlogSkeleton />
                <BlogSkeleton />
                <BlogSkeleton />
                <BlogSkeleton />
            </>
        );
    } else if (blogs.length > 0) {
        content = blogs.map((item) => (
            <BlogComponent blog={item} key={item.id} />
        ));
    } else {
        content = <div>No blogs available</div>;
    }


    return (
        <div className="px-10  ">
            <nav className="relative  h-14 flex items-center justify-between">
                <Link to={"/"} className="text-lg   font-bold">
                    Write.
                </Link>
                <Menu className="hover:cursor-pointer" onClick={() => setisMobileNavOpen(prev => !prev)} />
            </nav>
            {isMobileNavOpen && (

                <div className="    ">

                    <Dialog>
                        <DialogTrigger className="w-full">
                            <div className="flex bg-gray-200 p-2 rounded-sm items-center gap-2">
                                <Search color="gray" size={14} />
                                <div className="text-muted-foreground">Search</div>

                            </div>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Search for blogs</DialogTitle>
                                <DialogDescription className="relative">
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search Blogs..."
                                        className="px-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />

                                    {searchTerm && (
                                        <ul className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-300 shadow-md rounded-md z-10">
                                            <li>
                                                <Link to={`/blogs/?search=${encodeURIComponent(searchTerm)}`}>
                                                    <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                        <span>Search for </span>
                                                        <span className="text-blue-500">&quot;{searchTerm}&quot;</span>
                                                    </div>
                                                </Link>
                                            </li>
                                        </ul>
                                    )}
                                </DialogDescription>

                            </DialogHeader>
                        </DialogContent>
                    </Dialog>
                    {authenticated ? (

                        <div className="flex  flex-col">
                            <Button className="cursor-pointer my-4" onClick={() => navigate("/create")}>
                                <Plus />
                                Create a blog
                            </Button>

                            <Button
                                onClick={() => {
                                    if (!authenticated) return;
                                    localStorage.removeItem("access-token");
                                    toast.success("Logged out");
                                    navigate("/");
                                }}
                                variant={"secondary"}
                                className="hover:cursor-pointer"
                            >
                                <LogOut />
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex flex-col space-y-3">
                            <div></div>
                            <Button onClick={() => navigate("/login")}>Login</Button>
                            <Button onClick={() => navigate("/register")} variant={"secondary"}>
                                Create Account
                            </Button>
                        </div>

                    )}

                </div>
            )}
            <Breadcrumb className="my-4">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink>
                            <Link to={"/home"} className="flex space-x-2 items-center">
                                {" "}
                                <HomeIcon size={13} />
                                <div>Home</div>
                            </Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>

            <div className="mt-5 lg:grid lg:grid-cols-2 space-y-4">
                {content}
            </div>

            <Footer />
        </div>
    );
};

export default Home;
const BlogSkeleton = () => (
    <div className="space-y-3 p-4 border rounded-md">
        <Skeleton className="h-6 w-3/4" />   {/* title */}
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
    </div>
);
