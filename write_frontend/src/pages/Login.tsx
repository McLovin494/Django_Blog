import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BASE_URL } from "@/constants/BaseUrl";
import api from "@/lib/axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const Login = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formValues, setFormValues] = useState({
        email: "",
        password: "",
    });

    const handleFormSubmission = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setLoading(true);
            console.log(formValues.email, formValues.password);
            const res = await api.post(`${BASE_URL}/api/accounts/token/`, {
                email: formValues.email,
                password: formValues.password,
            });
            localStorage.setItem("access-token", res.data.access);
            localStorage.setItem("auth-user", res.data.user_id);
            toast.success("Welcome back");
            navigate("/home");
            console.log(res.data);
        } catch (error) {
            console.log(error);
            toast.error("Invalid credentials. Please try again.");
            JSON.stringify(error, null, 2);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Link to="/" className="text-3xl font-bold text-gray-900">
                        Write.
                    </Link>
                    <p className="mt-2 text-sm text-gray-600">
                        Welcome back! Please login to your account.
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">
                        Log in
                    </h1>

                    <form onSubmit={handleFormSubmission} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-sm font-medium text-gray-900">
                                Email
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                value={formValues.email}
                                onChange={(e) =>
                                    setFormValues((prev) => ({
                                        ...prev,
                                        email: e.target.value,
                                    }))
                                }
                                placeholder="name@example.com"
                                required
                                disabled={loading}
                                className="w-full"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-sm font-medium text-gray-900">
                                Password
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                value={formValues.password}
                                onChange={(e) =>
                                    setFormValues((prev) => ({
                                        ...prev,
                                        password: e.target.value,
                                    }))
                                }
                                placeholder="••••••••"
                                required
                                disabled={loading}
                                className="w-full"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Logging in...
                                </>
                            ) : (
                                "Log in"
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{" "}
                            <Link
                                to="/register"
                                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                            >
                                Sign up
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <Link
                        to="/"
                        className="text-sm text-gray-600 hover:text-gray-900 hover:underline"
                    >
                        ← Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;