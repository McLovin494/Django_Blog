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
import { Edit2, HomeIcon, LogOut, Menu, Plus, Search, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import useCurrentUserId from "@/hooks/useCurrentUserId";

const Edit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState<BlogType | null>(null);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    const authenticated = !!localStorage.getItem("access-token")
    const currentUser = useCurrentUserId()
    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await api.get(`${BASE_URL}/api/blog/${id}/`);
                if (res.data) {
                    setBlog(res.data);
                    setTitle(res.data.title);
                    setContent(res.data.content);
                }
            } catch (err) {
                console.error("Error fetching blog:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBlog();
    }, [id]);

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
            navigate(`/${id}`);
        } catch (err) {
            console.error("Error updating blog:", err);
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-gray-600">Loading...</div>
        </div>
    );
    if (Number(currentUser) !== Number(blog?.author.id)) {

        navigate('/')
    }
    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 ">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to={"/"} className="text-xl sm:text-2xl font-bold text-gray-900">
                            Write.
                        </Link>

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

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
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
                            <BreadcrumbLink className="flex items-center gap-2 text-gray-500">
                                <Edit2 size={14} />
                                <span>Edit</span>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8 lg:p-10">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
                        Edit Your Blog
                    </h1>

                    <form onSubmit={handleBlogEdit} className="space-y-6 sm:space-y-8">
                        <div className="space-y-3">
                            <Label htmlFor="title" className="text-base font-semibold">Title</Label>
                            <Input
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Eg. How to become a software engineer."
                                required
                                className="text-base"
                            />
                        </div>

                        <div className="space-y-3" data-color-mode="light">
                            <Label className="text-base font-semibold">Content</Label>
                            <div className="border border-gray-200 rounded-md overflow-hidden">
                                <MDEditor
                                    preview="edit"
                                    value={content}
                                    onChange={(val) => setContent(val || "")}
                                    height={400}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 pt-4">
                            <Button type="submit" className="w-full sm:w-auto">
                                Save Changes
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate(`/${id}`)}
                                className="w-full sm:w-auto"
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Edit;