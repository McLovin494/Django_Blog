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
import { HomeIcon, LogOut, Pen, Plus } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
const Create = () => {
    const router = useNavigate();
    const tokenCheck = useTokenCheck();
    if (!tokenCheck) {
        router("/login");
    }
    const [value, setValue] = useState("");
    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(false)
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
            <Breadcrumb className="my-4">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink >
                            <Link to={"/"} className="flex space-x-2 items-center">
                                <HomeIcon size={13} />
                                <div>Home</div>
                            </Link>
                        </BreadcrumbLink>                  </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/home" className="flex space-x-2 items-center">
                            <Pen size={13} />
                            <div>Create</div>
                        </BreadcrumbLink>                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>
            <form action="" onSubmit={handleBlogSubmit} className="mt-10 space-y-10">
                <div className="space-y-4">
                    <Label>Title</Label>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Eg. How to become a software engineer."
                    />
                </div>
                <div className="space-y-4" data-color-mode="light">
                    <Label>Content</Label>
                    <MDEditor
                        preview="edit"
                        value={value}
                        onChange={(val) => setValue(val || "")}
                    />
                </div>
                <Button disabled={loading} className="text-sm hover:cursor-pointer">{loading ? <Spinner /> : "Submit"}</Button>
            </form>
            <Footer />
        </div>
    );
};

export default Create;
