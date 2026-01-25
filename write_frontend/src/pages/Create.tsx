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
import { useState, type FormEvent } from "react";
import MDEditor from "@uiw/react-md-editor";
import Footer from "@/components/shared/Footer";
import { BASE_URL } from "@/constants/BaseUrl";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { useTokenCheck } from "@/hooks/useTokenCheck";
import api from "@/lib/axios";
import { HomeIcon, LogOut, Pen, Plus, Menu, X } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

const Create = () => {
    const router = useNavigate();
    const tokenCheck = useTokenCheck();
    if (!tokenCheck) {
        router("/login");
    }
    const [value, setValue] = useState("");
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(false);
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
    const authenticated = !!localStorage.getItem("access-token");

    const handleBlogSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!authenticated) return;
        try {
            setLoading(true)
            const res = await api.post(
                `${BASE_URL}/api/blog/`,
                {
                    title: title,
                    content: value,
                },
                {
                    headers: {
                        Authorization: `Bearer ${authenticated}`,
                    },
                },
            );
            toast.success("Blog Posted !");
            router(`/${res.data.id}`);
            console.log(res.data);
        } catch (error) {
            toast.error("Something went wrong! Try again later");
            console.log(error);
            JSON.stringify(error, null, 2);
        } finally {
            setLoading(false)
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 ">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to={"/"} className="text-xl sm:text-2xl font-bold text-gray-900">
                            Write.
                        </Link>

                        <div className="hidden md:flex items-center gap-3">
                            {authenticated ? (
                                <>
                                    <Button onClick={() => router("/create")} size="sm" className="gap-2">
                                        <Plus size={16} />
                                        Create
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            if (!authenticated) return;
                                            localStorage.removeItem("access-token");
                                            toast.success("Logged out");
                                            router("/");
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
                                    <Button onClick={() => router("/login")} variant="outline" size="sm">Login</Button>
                                    <Button onClick={() => router("/register")} size="sm">Sign Up</Button>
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
                                <Button className="w-full gap-2" onClick={() => router("/create")}>
                                    <Plus size={18} />
                                    Create a blog
                                </Button>
                                <Button
                                    onClick={() => {
                                        if (!authenticated) return;
                                        localStorage.removeItem("access-token");
                                        toast.success("Logged out");
                                        router("/");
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
                                <Button onClick={() => router("/login")} className="w-full">Login</Button>
                                <Button onClick={() => router("/register")} variant="outline" className="w-full">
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
                                <Pen size={14} />
                                <span>Create</span>
                            </BreadcrumbLink>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8 lg:p-10">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8">
                        Create a New Blog
                    </h1>

                    <form onSubmit={handleBlogSubmit} className="space-y-6 sm:space-y-8">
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
                                    value={value}
                                    onChange={(val) => setValue(val || "")}
                                    height={400}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 pt-4">
                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full sm:w-auto"
                            >
                                {loading ? <Spinner /> : "Publish Blog"}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => router("/home")}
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

export default Create;