import Footer from "@/components/shared/Footer";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useEffect, useState } from "react";
import { BASE_URL } from "@/constants/BaseUrl";
import api from "@/lib/axios";
import type { BlogType } from "@/lib/types";
import MDEditor from "@uiw/react-md-editor";
import { toast } from "sonner";
import useCurrentUserId from "@/hooks/useCurrentUserId";
import { HomeIcon, LogOut, Menu, Plus, Search, X, Calendar, User } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const Details = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState<BlogType>();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const [deleteLoading, setDeleteLoading] = useState(false)
    const [searchTerm, setSearchTerm] = useState("");
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

    useEffect(() => {
        const fetchBlogById = async () => {
            try {
                setLoading(true)
                const res = await api.get(`${BASE_URL}/api/blog/${id}/?t=${Date.now()}`);
                if (res.data) {
                    setBlog(res.data);
                }
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false)
            }
        };
        fetchBlogById();
    }, [id]);

    useEffect(() => {
        const timeout = setTimeout(async () => {
            const res = await api.get(`${BASE_URL}/api/blog/?search=${searchTerm}/`)
            console.log(res.data)
        }, 1000);
        return () => {
            clearTimeout(timeout)
        }
    }, [searchTerm])

    const handleDeleteBlog = async () => {
        try {
            setDeleteLoading(true)
            await api.delete(`${BASE_URL}/api/blog/${id}/delete/`);
            toast.success("Blog deleted!");
            navigate("/home");
        } catch (error) {
            console.log(error);
        } finally {
            setDeleteLoading(false)
        }
    };

    const currUserId = useCurrentUserId()
    const authenticated = !!localStorage.getItem("access-token")

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 ">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to={"/"} className="text-xl sm:text-2xl font-bold text-gray-900">
                            Write.
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-3">
                            <Dialog>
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
                                <>
                                    <Button onClick={() => navigate("/create")} size="sm" className="gap-2">
                                        <Plus size={16} />
                                        Create
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            if (!authenticated) return;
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
                        <Dialog>
                            <DialogTrigger className="w-full">
                                <div className="flex bg-gray-100 p-3 rounded-lg items-center gap-2 hover:bg-gray-200 transition-colors">
                                    <Search color="gray" size={18} />
                                    <div className="text-gray-600">Search blogs</div>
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
                            <div className="flex flex-col gap-2">
                                <Button className="w-full gap-2" onClick={() => navigate("/create")}>
                                    <Plus size={18} />
                                    Create a blog
                                </Button>
                                <Button
                                    onClick={() => {
                                        if (!authenticated) return;
                                        localStorage.removeItem("access-token");
                                        toast.success("Logged out");
                                        navigate("/");
                                    }}
                                    variant="outline"
                                    className="w-full gap-2"
                                >
                                    <LogOut size={18} />
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <Button onClick={() => navigate("/login")} className="w-full">Login</Button>
                                <Button onClick={() => navigate("/register")} variant="outline" className="w-full">
                                    Create Account
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <Breadcrumb className="mb-6">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink>
                                <Link to={"/"} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                                    <HomeIcon size={14} />
                                    <span>Home</span>
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink className="text-gray-500">Blog</BreadcrumbLink>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8 lg:p-10">
                    {loading ? (
                        <DetailsSkeleton />
                    ) : (
                        <>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                                {blog?.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm text-gray-500 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-gray-200">
                                <div className="flex items-center gap-2">
                                    <User className="w-4 h-4 text-gray-400" />
                                    <span className="font-medium">{blog?.author.username}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    <span>{new Date().toDateString()}</span>
                                </div>
                            </div>

                            {Number(currUserId) === blog?.author.id && (
                                <div className="flex flex-wrap gap-3 mb-8 sm:mb-10">
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="destructive" size="sm">
                                                {deleteLoading ? "Deleting..." : "Delete"}
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>
                                                    Are you absolutely sure?
                                                </AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={handleDeleteBlog}>
                                                    Continue
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>

                                    <Button
                                        onClick={() => navigate(`/${id}/edit`)}
                                        variant="outline"
                                        size="sm"
                                    >
                                        Edit
                                    </Button>
                                </div>
                            )}

                            <div data-color-mode="light" className="prose prose-sm sm:prose lg:prose-lg max-w-none">
                                <MDEditor.Markdown source={blog?.content} />
                            </div>
                        </>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Details;

const DetailsSkeleton = () => (
    <div className="space-y-6">
        <Skeleton className="h-10 sm:h-12 w-full sm:w-3/4" />
        <div className="flex flex-wrap gap-4 pb-6 border-b border-gray-200">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-32" />
        </div>
        <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/6" />
        </div>
    </div>
);