import BlogComponent from "@/components/shared/BlogComponent";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Footer from "@/components/shared/Footer";
import { useEffect, useState } from "react";
import { BASE_URL } from "../constants/BaseUrl";
import api from "@/lib/axios";
import type { BlogType } from "@/lib/types";
import { HomeIcon } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
const SearchPage = () => {
    const [blogs, setBlogs] = useState<BlogType[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [queryParam] = useSearchParams()
    const queryTerm = queryParam.get('search') || ""
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        const fetchAllBlogs = async () => {
            try {
                setLoading(true);
                const res = await api.get(`${BASE_URL}/api/blog/?search=${queryTerm}`);
                if (res.data) setBlogs(res.data);
            } finally {
                setLoading(false);
            }
        };
        fetchAllBlogs();
    }, [queryTerm]);
    useEffect(() => {
        const timeout = setTimeout(async () => {
            const res = await api.get(`${BASE_URL}/api/blog/    ?search=${searchTerm}/`)
            console.log(res.data)
        }, 1000);
        return () => {
            clearTimeout(timeout)
        }
    }, [searchTerm])

    if (loading)
        return (
            <div className="h-screen gap-4 w-screen flex items-center justify-center">
                <Spinner />
                <div className="text-2xl font-medium">Loading...</div>
            </div>
        );
    return (
        <div className="px-28 ">
            <nav className=" h-14 flex items-center justify-between">
                <Link to={"/"} className="text-lg   font-bold">
                    Write.
                </Link>
                <div className="flex flex-col flex-1 mx-10 relative">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search Blogs..."
                        className="px-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {searchTerm && (
                        <ul className="absolute top-full mt-1 w-full bg-white border border-gray-300 shadow-md rounded-md z-10">
                            <Link to={`/blogs/?search=${searchTerm}`}>
                                <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                                    <div className="flex">Search for &quot;<div className="text-blue-400">{searchTerm}</div>&quot;</div>
                                </div>
                            </Link>
                        </ul>
                    )}
                </div>


                <div className="space-x-4  ">
                    <Button >Login</Button>
                    <Button  >
                        Create Account
                    </Button>
                </div>

            </nav>
            <Breadcrumb className="my-4">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink>
                            <Link to={"/home"} className="flex space-x-2 items-center">
                                {" "}
                                <HomeIcon size={13} />
                                <div>Home</div>
                            </Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>

            <div>Searching for <span className="font-bold">{queryTerm}</span></div>
            <div className="mt-5 space-y-4">
                {blogs && blogs.length > 0 ? (
                    <>
                        {blogs.map((item) => (
                            <BlogComponent blog={item} key={item.id} />
                        ))}
                    </>
                ) : (
                    <div>No blogs available</div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default SearchPage;
