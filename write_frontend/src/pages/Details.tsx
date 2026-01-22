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
import NavbarMain from "@/components/shared/NavbarMain";
import { useEffect, useState } from "react";
import { BASE_URL } from "@/constants/BaseUrl";
import api from "@/lib/axios";
import type { BlogType } from "@/lib/types";
import MDEditor from "@uiw/react-md-editor";
import { toast } from "sonner";
import useCurrentUserId from "@/hooks/useCurrentUserId";
import { HomeIcon } from "lucide-react";
const Details = () => {
    const { id } = useParams();
    const [blog, setBlog] = useState<BlogType>();
    const navigate = useNavigate();
    useEffect(() => {
        console.log("calling blog by id");

        const fetchBlogById = async () => {
            const res = await api.get(`${BASE_URL}/api/blog/${id}/?t=${Date.now()}`);
            if (res.data) {
                setBlog(res.data);
            }
        };
        fetchBlogById();
    }, [id]);
    const handleDeleteBlog = async () => {
        await api.delete(`${BASE_URL}/api/blog/${id}/delete/`);
        toast.success("Blog deleted!");
        navigate("/home");
    };
    const currUserId = useCurrentUserId()


    return (
        <div className="px-28">
            <NavbarMain />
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
            <div className="  mt-6">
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
                                    <Button className="cursor-pointer" variant={"destructive"}>
                                        Delete
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete
                                            your blog from our servers.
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
                            <Button onClick={() => navigate(`/${id}/edit`)} variant={"secondary"}>
                                Edit
                            </Button>
                        </>
                    )}

                </div>
                <p data-color-mode="light" className="mt-10">
                    <MDEditor.Markdown source={blog?.content} />
                </p>
            </div>
            <Footer />
        </div>
    );
};

export default Details;
