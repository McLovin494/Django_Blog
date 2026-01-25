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
import { HomeIcon, LogOut, Menu, Plus, Search, X } from "lucide-react";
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
        <div className="min-h-screen bg-gray-50">
            <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 ">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to={"/"} className="text-xl sm:text-2xl font-bold text-gray-900">
                            Write.
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-3">
                            <Dialog open={open} onOpenChange={setOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="ghost" size="sm" className="gap-2">
                                        <Search size={16} />
                                        <span className="hidden lg:inline">Search</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Search for blogs</DialogTitle>
                                        <DialogDescription className="relative">
                                            <input
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                placeholder="Search blogs..."
                                                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                            {searchTerm && (
                                                <Link
                                                    to={`/blogs/?search=${encodeURIComponent(searchTerm)}`}
                                                    onClick={() => setOpen(false)}
                                                >
                                                    <div className="mt-2 px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-md">
                                                        Search for{" "}
                                                        <span className="text-blue-500 font-semibold">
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
                                <>
                                    <Button onClick={() => navigate("/create")} size="sm" className="gap-2">
                                        <Plus size={16} />
                                        Create
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            localStorage.removeItem("access-token");
                                            toast.success("Logged out");
                                            navigate("/");
                                        }}
                                        variant="outline"
                                        size="sm"
                                        className="gap-2"
                                    >
                                        <LogOut size={16} />
                                        Logout
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button onClick={() => navigate("/login")} variant="outline" size="sm">Login</Button>
                                    <Button onClick={() => navigate("/register")} size="sm">Sign Up</Button>
                                </>
                            )}
                        </div>

                        <button
                            onClick={() => setIsMobileNavOpen(prev => !prev)}
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            {isMobileNavOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </nav>

            {isMobileNavOpen && (
                <div className="md:hidden bg-white border-b border-gray-200 shadow-lg">
                    <div className="px-4 py-4 space-y-3">
                        <Dialog open={open} onOpenChange={setOpen}>
                            <DialogTrigger className="w-full">
                                <div className="flex bg-gray-100 p-3 rounded-lg items-center gap-2 hover:bg-gray-200 transition-colors">
                                    <Search size={18} />
                                    <span className="text-gray-600">Search blogs</span>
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
                                            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        {searchTerm && (
                                            <Link
                                                to={`/blogs/?search=${encodeURIComponent(searchTerm)}`}
                                                onClick={() => setOpen(false)}
                                            >
                                                <div className="mt-2 px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-md">
                                                    Search for{" "}
                                                    <span className="text-blue-500 font-semibold">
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
                            <div className="flex flex-col gap-2">
                                <Button className="w-full gap-2" onClick={() => navigate("/create")}>
                                    <Plus size={18} />
                                    Create a blog
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full gap-2"
                                    onClick={() => {
                                        localStorage.removeItem("access-token");
                                        toast.success("Logged out");
                                        navigate("/");
                                    }}
                                >
                                    <LogOut size={18} />
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <Button onClick={() => navigate("/login")} className="w-full">Login</Button>
                                <Button
                                    variant="outline"
                                    onClick={() => navigate("/register")}
                                    className="w-full"
                                >
                                    Create Account
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <Breadcrumb className="mb-6">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink>
                                <Link to="/home" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                                    <HomeIcon size={14} />
                                    <span>Home</span>
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink className="text-gray-500">Search</BreadcrumbLink>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                        Search Results
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600">
                        Searching for <span className="font-semibold text-blue-600">{queryTerm}</span>
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                    {loading ? (
                        <BlogSkeletonList />
                    ) : blogs.length > 0 ? (
                        blogs.map((item) => (
                            <BlogComponent key={item.id} blog={item} />
                        ))
                    ) : (
                        <div className="col-span-full text-center py-16 px-4">
                            <div className="text-gray-400 text-lg mb-2">
                                No blogs found for "{queryTerm}"
                            </div>
                            <p className="text-gray-500 text-sm mb-6">
                                Try searching with different keywords
                            </p>
                            <Button onClick={() => navigate("/home")} variant="outline">
                                Back to Home
                            </Button>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default SearchPage;

const BlogSkeletonList = ({ count = 6 }: { count?: number }) => (
    <>
        {Array.from({ length: count }).map((_, i) => (
            <BlogSkeleton key={i} />
        ))}
    </>
);

const BlogSkeleton = () => (
    <div className="bg-white rounded-lg border border-gray-200 p-5 sm:p-6 lg:p-7 space-y-4 animate-pulse">
        <div className="flex items-center gap-4">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-7 sm:h-8 w-3/4" />
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
        </div>
        <Skeleton className="h-4 w-24" />
    </div>
);