import Footer from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { useTokenCheck } from "@/hooks/useTokenCheck";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const Landing = () => {
    const navigate = useNavigate();
    const isAuthenticated = useTokenCheck();
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

    useEffect(() => {
        if (isAuthenticated) navigate("/home");
    }, [isAuthenticated, navigate]);

    return (
        <div className="min-h-screen bg-white">
            <nav className="border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link to={"/"} className="text-xl sm:text-2xl font-bold text-gray-900">
                            Write.
                        </Link>

                        <div className="hidden md:flex items-center gap-3">
                            <Button onClick={() => navigate("/login")} variant="ghost" size="sm">
                                Login
                            </Button>
                            <Button onClick={() => navigate("/register")} size="sm">
                                Get Started
                            </Button>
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
                <div className="md:hidden bg-white border-b border-gray-200">
                    <div className="px-4 py-4 space-y-2">
                        <Button onClick={() => navigate("/login")} variant="ghost" className="w-full justify-start">
                            Login
                        </Button>
                        <Button onClick={() => navigate("/register")} variant="ghost" className="w-full justify-start">
                            Get Started
                        </Button>
                    </div>
                </div>
            )}

            <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 lg:pt-36 pb-20 sm:pb-28">
                <div className="text-center space-y-6 sm:space-y-8">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                        Write. Publish. Share.
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        A simple platform for writers to share their ideas without distractions.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4">
                        <Button
                            onClick={() => navigate("/register")}
                            size="lg"
                            className="w-full sm:w-auto"
                        >
                            Start Writing
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                        <Button
                            onClick={() => navigate("/home")}
                            variant="outline"
                            size="lg"
                            className="w-full sm:w-auto"
                        >
                            Explore Blogs
                        </Button>
                    </div>
                </div>
            </section>

            <section className="border-t border-gray-200 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12">
                        <div className="text-center space-y-3">
                            <div className="text-3xl sm:text-4xl mb-2">✍️</div>
                            <h3 className="text-lg font-semibold text-gray-900">Clean Editor</h3>
                            <p className="text-sm text-gray-600">
                                Distraction-free writing experience
                            </p>
                        </div>
                        <div className="text-center space-y-3">
                            <div className="text-3xl sm:text-4xl mb-2">📝</div>
                            <h3 className="text-lg font-semibold text-gray-900">Your Content</h3>
                            <p className="text-sm text-gray-600">
                                Full control over your posts
                            </p>
                        </div>
                        <div className="text-center space-y-3">
                            <div className="text-3xl sm:text-4xl mb-2">📖</div>
                            <h3 className="text-lg font-semibold text-gray-900">Simple Reading</h3>
                            <p className="text-sm text-gray-600">
                                No clutter, just great content
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-t border-gray-200">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 text-center">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                        Ready to start?
                    </h2>
                    <p className="text-base sm:text-lg text-gray-600 mb-8">
                        Join writers who value simplicity and clarity.
                    </p>
                    <Button
                        onClick={() => navigate("/register")}
                        size="lg"
                    >
                        Create Your First Blog
                    </Button>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Landing;