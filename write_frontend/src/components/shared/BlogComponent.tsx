import { getExcerpt } from "@/lib/getExcerpt";
import type { BlogType } from "@/lib/types";
import { Link } from "react-router-dom";

interface BlogComponentProps {
    blog: BlogType;
}

const BlogComponent = ({ blog }: BlogComponentProps) => {
    return (
        <div className="rounded-lg  border bg-background px-6 py-4 h-[20vh] lg:h-[32] md:bg-gray-200 lg:bg-blue-500  space-y-2 hover:shadow-sm transition">
            <h2 className="text-lg  font-semibold leading-snug">
                <Link to={`/${blog.id}`} className="hover:underline">
                    {blog.title}
                </Link>
            </h2>

            <p className="text-sm  text-muted-foreground leading-relaxed">
                {getExcerpt(blog.content ?? "", 100)}
            </p>
        </div>
    );
};

export default BlogComponent;
