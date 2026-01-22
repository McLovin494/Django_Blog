import { Label } from "@/components/ui/label";
import { BASE_URL } from "@/constants/BaseUrl";
import api from "@/lib/axios";
import { useState, type FormEvent } from "react";

import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
    const navigate = useNavigate();
    const [formValues, setFormValues] = useState({
        email: "",
        password: "",
    });
    const handleFormSubmission = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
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
            toast.error("Something went wrong! Please try again later");
            JSON.stringify(error, null, 2);
        }
    };
    return (
        <section className="bg-gray-50 dark:bg-gray-900">
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Log in to your account
                        </h1>
                        <form
                            onSubmit={handleFormSubmission}
                            className="space-y-4 md:space-y-6"
                        >
                            <div>
                                <Label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Your email
                                </Label>
                                <input
                                    value={formValues.email}
                                    onChange={(e) =>
                                        setFormValues((prev) => ({
                                            ...prev,
                                            email: e.target.value,
                                        }))
                                    }
                                    type="email"
                                    name="email"
                                    id="email"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    placeholder="name@company.com"
                                />
                            </div>
                            <div>
                                <Label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Password
                                </Label>
                                <input
                                    value={formValues.password}
                                    onChange={(e) =>
                                        setFormValues((prev) => ({
                                            ...prev,
                                            password: e.target.value,
                                        }))
                                    }
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="••••••••"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                />
                            </div>

                            <button className="w-full cursor-pointer text-white bg-black hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
                                Log in
                            </button>
                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                Don&apos;t have an account?{" "}
                                <Link
                                    to={"/register"}
                                    className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                                >
                                    Create an account
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Login;
