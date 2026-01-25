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
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";

const SearchPage = () => {
    const [blogs, setBlogs] = useState<BlogType[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [queryParam] = useSearchParams();
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    const authenticated = !!localStorage.getItem("access-token");
    const queryTerm = queryParam.get("search") || "";
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const fetchAllBlogs = async () => {
            try {
                setLoading(true);
                const res = await api.get(
                    `${BASE_URL}/api/blog/?search=${queryTerm}`
                );
                setBlogs(res.data || []);
            } finally {
                setLoading(false);
            }
        };
        fetchAllBlogs();
    }, [queryTerm]);

    return (
        <div className="px-10">
            <nav className="h-14 flex items-center justify-between">
                <Link to="/" className="text-lg font-bold">
                    Write.
                </Link>
                <Menu
                    className="cursor-pointer"
                    onClick={() => setIsMobileNavOpen((p) => !p)}
                />
            </nav>

            {isMobileNavOpen && (
                <div>
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger className="w-full">
                            <div className="flex bg-gray-200 p-2 rounded-sm items-center gap-2">
                                <Search size={14} />
                                <span className="text-muted-foreground">Search</span>
                            </div>
                        </DialogTrigger>

                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Search for blogs</DialogTitle>
                                <DialogDescription className="relative">
                                    <input
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        placeholder="Search blogs..."
                                        className="w-full px-4 py-2 border rounded-md"
                                    />

                                    {searchTerm && (
                                        <Link
                                            to={`/blogs/?search=${encodeURIComponent(searchTerm)}`}
                                            onClick={() => setOpen(false)} // 👈 CLOSES DIALOG
                                        >
                                            <div className="mt-2 px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                                Search for{" "}
                                                <span className="text-blue-500">
                                                    "{searchTerm}"
                                                </span>
                                            </div>
                                        </Link>
                                    )}
                                </DialogDescription>
                            </DialogHeader>
                        </DialogContent>
                    </Dialog>

                    {authenticated ? (
                        <div className="flex flex-col">
                            <Button className="my-4" onClick={() => navigate("/create")}>
                                <Plus /> Create a blog
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => {
                                    localStorage.removeItem("access-token");
                                    toast.success("Logged out");
                                    navigate("/");
                                }}
                            >
                                <LogOut /> Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            <Button onClick={() => navigate("/login")}>Login</Button>
                            <Button
                                variant="secondary"
                                onClick={() => navigate("/register")}
                            >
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
                            <Link to="/home" className="flex gap-2 items-center">
                                <HomeIcon size={13} />
                                Home
                            </Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>

            <div>
                Searching for <span className="font-bold">{queryTerm}</span>
            </div>

            <div className="mt-5 space-y-4">
                {loading ? (
                    <BlogSkeletonList />
                ) : blogs.length > 0 ? (
                    blogs.map((item) => (
                        <BlogComponent key={item.id} blog={item} />
                    ))
                ) : (
                    <div>No blogs available</div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default SearchPage;
const BlogSkeletonList = ({ count = 5 }: { count?: number }) => (
    <>
        {Array.from({ length: count }).map((_, i) => (
            <BlogSkeleton key={i} />
        ))}
    </>
);

const BlogSkeleton = () => (
    <div className="space-y-3 p-4 border rounded-md animate-pulse">
        <Skeleton className="h-6 w-3/4" />
        <div className="flex gap-3">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-16" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-2/3" />
    </div>
);
