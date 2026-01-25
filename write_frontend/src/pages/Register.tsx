import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { BASE_URL } from "@/constants/BaseUrl";
import api from "@/lib/axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const Register = () => {
    const [formValues, setFormValues] = useState({
        username: "",
        email: "",
        password: "",
        password2: "",
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleFormSubmission = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (formValues.password !== formValues.password2) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            const res = await api.post(`${BASE_URL}/api/accounts/register/`, {
                username: formValues.username,
                email: formValues.email,
                password: formValues.password,
                password2: formValues.password2,
            });
            console.log(res.data);
            toast.success("Account created! Login to proceed");
            navigate("/login");
        } catch (error: unknown) {
            console.log(error);

            toast.error("Something went wrong")
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <Link to="/" className="text-3xl font-bold text-gray-900">
                        Write.
                    </Link>
                    <p className="mt-2 text-sm text-gray-600">
                        Create your account and start writing
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sm:p-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">
                        Create an account
                    </h1>

                    <form onSubmit={handleFormSubmission} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="username" className="text-sm font-medium text-gray-900">
                                Username
                            </Label>
                            <Input
                                id="username"
                                type="text"
                                name="username"
                                value={formValues.username}
                                onChange={(e) =>
                                    setFormValues((prev) => ({
                                        ...prev,
                                        username: e.target.value,
                                    }))
                                }
                                placeholder="johndoe"
                                required
                                disabled={loading}
                                className="w-full"
                            />
                        </div>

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

                        <div className="space-y-2">
                            <Label htmlFor="password2" className="text-sm font-medium text-gray-900">
                                Confirm Password
                            </Label>
                            <Input
                                id="password2"
                                type="password"
                                name="password2"
                                value={formValues.password2}
                                onChange={(e) =>
                                    setFormValues((prev) => ({
                                        ...prev,
                                        password2: e.target.value,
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
                                    Creating account...
                                </>
                            ) : (
                                "Create account"
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
                            >
                                Log in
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

export default Register;