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
import { HomeIcon, LogOut, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
const Home = () => {
    const [blogs, setBlogs] = useState<BlogType[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(false);
    const authenticated = !!localStorage.getItem("access-token")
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
        <div className="px-28  ">
            <nav className=" h-14 flex items-center justify-between">
                <Link to={"/"} className="text-lg   font-bold">
                    Write.
                </Link>
                <div className="flex flex-col flex-1 mx-10 relative">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search Blogs..."
                        className="px-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {searchTerm && (
                        <ul className="absolute top-full mt-1 w-full bg-white border border-gray-300 shadow-md rounded-md z-10">
                            <Link to={`/blogs/?search=${searchTerm}`}>
                                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                    <div className="flex">Search for &quot;<div className="text-blue-400">{searchTerm}</div>&quot;</div>
                                </div>
                            </Link>
                        </ul>
                    )}
                </div>


                {authenticated ? (
                    <div className="flex items-center gap-4">
                        <Button className="cursor-pointer" onClick={() => navigate("/create")}>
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
                    <div className="space-x-4  ">
                        <Button onClick={() => navigate("/login")}>Login</Button>
                        <Button onClick={() => navigate("/register")} variant={"secondary"}>
                            Create Account
                        </Button>
                    </div>
                )}

            </nav>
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

            <div className="mt-5 space-y-4">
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
