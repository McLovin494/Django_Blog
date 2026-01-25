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
import { HomeIcon, LogOut, Plus } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
const Details = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState<BlogType>();
    const router = useNavigate()
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false)
    const [deleteLoading, setDeleteLoading] = useState(false)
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
        <div className="px-28">
            <nav className=" h-14 flex items-center justify-between">
                <Link to={"/"} className="text-lg   font-bold">
                    Write.
                </Link>

                {authenticated ? (
                    <div className="flex items-center gap-4">
                        <Button className="cursor-pointer" onClick={() => router("/create")}>
                            <Plus />
                            Create a blog
                        </Button>
                        <Button
                            onClick={() => {
                                if (!authenticated) return;
                                localStorage.removeItem("access-token");
                                toast.success("Logged out");
                                router("/");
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
                        <Button onClick={() => router("/login")}>Login</Button>
                        <Button onClick={() => router("/register")} variant={"secondary"}>
                            Create Account
                        </Button>
                    </div>
                )}
            </nav>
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
                        <h1 className="text-4xl font-bold">{blog?.title}</h1>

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
                            <MDEditor.Markdown source={blog?.content} />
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
