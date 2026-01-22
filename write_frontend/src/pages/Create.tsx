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
import NavbarMain from "@/components/shared/NavbarMain";
import { BASE_URL } from "@/constants/BaseUrl";
import { toast } from "sonner";
import { Link, useNavigate } from "react-router-dom";
import { useTokenCheck } from "@/hooks/useTokenCheck";
import api from "@/lib/axios";
import { HomeIcon, Pen } from "lucide-react";
const Create = () => {
    const navigate = useNavigate();
    const tokenCheck = useTokenCheck();
    if (!tokenCheck) {
        navigate("/login");
    }
    const [value, setValue] = useState("");
    const [title, setTitle] = useState("");
    const authenticationToken = localStorage.getItem("access-token");
    const handleBlogSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!authenticationToken) return;
        try {
            const res = await api.post(
                `${BASE_URL}/api/blog/`,
                {
                    title: title,
                    content: value,
                },
                {
                    headers: {
                        Authorization: `Bearer ${authenticationToken}`,
                    },
                },
            );
            toast.success("Blog Posted !");
            navigate(`/${res.data.id}`);
            console.log(res.data);
        } catch (error) {
            toast.error("Something went wrong! Try again later");
            console.log(error);
            JSON.stringify(error, null, 2);
        }
    };
    return (
        <div className="px-28">
            <NavbarMain />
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
                <Button className="text-sm hover:cursor-pointer">Submit</Button>
            </form>
            <Footer />
        </div>
    );
};

export default Create;
