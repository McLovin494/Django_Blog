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
import { HomeIcon, LogOut, Menu, Plus, Search } from "lucide-react";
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
            const res = await api.get(`${BASE_URL}/api/blog/    ?search=${searchTerm}/`)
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
        <div className="px-10">
            <nav className="relative  h-14 flex items-center justify-between">
                <Link to={"/"} className="text-lg   font-bold">
                    Write.
                </Link>
                <Menu className="hover:cursor-pointer" onClick={() => setIsMobileNavOpen(prev => !prev)} />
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
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink>
                            <Link to={"/"} className="flex space-x-2 items-center">
                                <HomeIcon size={13} />
                                <div>Home</div>
                            </Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/components">Components</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>
            <div className="mt-6">
                {loading ? (
                    <DetailsSkeleton />
                ) : (
                    <>
                        <h1 className="text-2xl font-bold">{blog?.title}</h1>

                        <div className="text-muted-foreground mt-4 flex space-x-4">
                            <div className="text-xs">{blog?.author.username}</div>
                            <div className="text-xs">{new Date().toDateString()}</div>
                        </div>

                        <div className="my-6 space-x-4">
                            {Number(currUserId) === blog?.author.id && (
                                <>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="destructive">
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
                                        variant="secondary"
                                    >
                                        Edit
                                    </Button>
                                </>
                            )}
                        </div>

                        <p data-color-mode="light" className="mt-10">
                            <MDEditor.Markdown source={blog?.content} style={{ fontSize: "12px" }} />
                        </p>
                    </>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default Details;

const DetailsSkeleton = () => (
    <div className="mt-6 space-y-6">
        {/* Title */}
        <Skeleton className="h-10 w-3/4" />

        {/* Author + date */}
        <div className="flex space-x-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
        </div>

        {/* Action buttons */}
        <div className="flex space-x-4">
            <Skeleton className="h-9 w-20" />
            <Skeleton className="h-9 w-16" />
        </div>

        {/* Markdown content */}
        <div className="space-y-3 mt-8">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-11/12" />
            <Skeleton className="h-4 w-10/12" />
            <Skeleton className="h-4 w-9/12" />
            <Skeleton className="h-4 w-8/12" />
        </div>
    </div>
);
