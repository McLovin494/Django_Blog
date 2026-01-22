import BlogComponent from "@/components/shared/BlogComponent";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import axios from "axios";
import Footer from "@/components/shared/Footer";
import { useEffect, useState } from "react";
import { BASE_URL } from "../constants/BaseUrl";
import NavbarMain from "@/components/shared/NavbarMain";
import api from "@/lib/axios";
import type { BlogType } from "@/lib/types";
import { HomeIcon } from "lucide-react";
import { Link } from "react-router-dom";
const Home = () => {
    const [blogs, setBlogs] = useState<BlogType[]>([]);
    useEffect(() => {
        const fetchAllBlogs = async () => {
            const res = await api.get(`${BASE_URL}/api/blog/`);
            if (res.data) {
                setBlogs(res.data);
            }
        };
        fetchAllBlogs();
    }, []);

    useEffect(() => {
        const ping = async () => {
            try {
                const res = await axios.get(`${BASE_URL}/api/accounts/check/`);
                console.log("pinging");
                console.log(res.data);
            } catch (error) {
                JSON.stringify(error, null, 2);
            }
        };
        ping();
        console.log("pinging");
    }, []);
    return (
        <div className="px-28 ">
            <NavbarMain />
            <Breadcrumb className="my-4">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink  >
                            <Link to={"/home"} className="flex space-x-2 items-center">                                <HomeIcon size={13} />

                                <div>Home</div>
                            </Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>
            <div className="flex w-full  text-lg space-x-1  mt-4">
                {["Relevant", "Top", "Latest"].map((item) => (
                    <div
                        className="hover:bg-black hover:text-white  hover:cursor-pointer transition-all px-4 py-2 rounded-lg "
                        key={item}
                    >
                        {item}
                    </div>
                ))}
            </div>
            <div className="mt-5 space-y-4">
                {blogs.map((item) => (
                    <BlogComponent blog={item} key={item.id} />
                ))}
            </div>
            <Footer />
        </div>
    );
};

export default Home;
