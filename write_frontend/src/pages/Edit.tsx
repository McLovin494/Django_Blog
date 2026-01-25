import Footer from "@/components/shared/Footer";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BASE_URL } from "@/constants/BaseUrl";
import api from "@/lib/axios";
import type { BlogType } from "@/lib/types";
import MDEditor from "@uiw/react-md-editor";
import { Edit2, HomeIcon, LogOut, Plus } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const Edit = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [blog, setBlog] = useState<BlogType | null>(null);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const authenticated = !!localStorage.get("access-token")
    // Fetch blog by ID
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await api.get(`${BASE_URL}/api/blog/${id}/`);
                if (res.data) {
                    setBlog(res.data);
                    setTitle(res.data.title); // Prefill title
                    setContent(res.data.content); // Prefill content
                }
            } catch (err) {
                console.error("Error fetching blog:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBlog();
    }, [id]);

    // Handle blog edit submission
    const handleBlogEdit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!blog) return;
        console.log(title, content);
        try {
            const res = await api.patch(`${BASE_URL}/api/blog/${id}/update/`, {
                title: title,
                content: content,
            });
            console.log("updating");

            console.log("edit", res);
            navigate(`/${id}`); // Navigate to blog view
        } catch (err) {
            console.error("Error updating blog:", err);
        }
    };

    if (loading) return <div className="px-28 py-10">Loading...</div>;

    return (
        <div className="px-28">
            <nav className=" h-14 flex items-center justify-between">
                <Link to={"/"} className="text-lg   font-bold">
                    Write.
                </Link>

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
                            <Link to={"/"} className="flex space-x-2 items-center">                                <HomeIcon size={13} />
                                <div>Home</div>
                            </Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink
                            href="/home"
                            className="flex space-x-2 items-center"
                        >
                            <Edit2 size={13} />
                            <div>Edit</div>
                        </BreadcrumbLink>{" "}
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <form onSubmit={handleBlogEdit} className="mt-10 space-y-10">
                <div className="space-y-4">
                    <Label>Title</Label>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Eg. How to become a software engineer."
                        required
                    />
                </div>

                <div className="space-y-4" data-color-mode="light">
                    <Label>Content</Label>
                    <MDEditor
                        preview="edit"
                        value={content}
                        onChange={(val) => setContent(val || "")}
                    />
                </div>

                <Button className="text-sm hover:cursor-pointer">Submit</Button>
            </form>

            <Footer />
        </div>
    );
};

export default Edit;
