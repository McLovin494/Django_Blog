import { getExcerpt } from "@/lib/getExcerpt";
import type { BlogType } from "@/lib/types";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";

interface BlogComponentProps {
    blog: BlogType;
}

const BlogComponent = ({ blog }: BlogComponentProps) => {
    const formatDate = (dateString: string | Date) => {
        const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <article className="group relative bg-white rounded-lg border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-blue-400 hover:-translate-y-1">
            <div className="p-5 sm:p-6 lg:p-7">
                <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                        <span className="font-medium">{blog.author?.username || 'Anonymous'}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                        <span>{blog.created_at ? formatDate(blog.created_at) : 'Recently'}</span>
                    </div>
                </div>

                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2">
                    <Link to={`/${blog.id}`} className="hover:underline decoration-2 underline-offset-2">
                        {blog.title}
                    </Link>
                </h2>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3 mb-4">
                    {getExcerpt(blog.content ?? "")}
                </p>

                <Link
                    to={`/${blog.id}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:gap-3 transition-all duration-200"
                >
                    Read more
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </article>
    );
};

export default BlogComponent;