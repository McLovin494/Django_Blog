import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BASE_URL } from "@/constants/BaseUrl";
import api from "@/lib/axios";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Register = () => {
    const [formValues, setFormValues] = useState({
        username: "",
        email: "",
        password: "",
        password2: "",
    });
    const navigate = useNavigate();
    const handleFormSubmission = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const res = await api.post(`${BASE_URL}/api/accounts/register/`, {
                username: formValues.username,
                email: formValues.email,
                password: formValues.password,
                password2: formValues.password2,
            });
            console.log(res.data);
            toast.success("Account created! Login to proceed");
            navigate("/login");
        } catch (error) {
            console.log(error);

            toast.error("Something went wrong. Please try again later!");
        }
    };
    return (
        <section className="bg-gray-50 dark:bg-gray-900">
            <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                    <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                        <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                            Create an account
                        </h1>
                        <form
                            onSubmit={handleFormSubmission}
                            className="space-y-4 md:space-y-6"
                            action="#"
                        >
                            <div>
                                <Label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Your Username
                                </Label>
                                <Input
                                    onChange={(e) =>
                                        setFormValues((prev) => ({
                                            ...prev,
                                            username: e.target.value,
                                        }))
                                    }
                                    value={formValues.username}
                                    type="username"
                                    name="username"
                                    id="username"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                    placeholder="James Cook"
                                />
                            </div>
                            <div>
                                <Label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Your email
                                </Label>
                                <Input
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
                                <Input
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
                            <div>
                                <Label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                                    Confirm password
                                </Label>
                                <Input
                                    onChange={(e) =>
                                        setFormValues((prev) => ({
                                            ...prev,
                                            password2: e.target.value,
                                        }))
                                    }
                                    type="password"
                                    name="password2"
                                    id="password2"
                                    placeholder="••••••••"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full text-white bg-black hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
                            >
                                Create an account
                            </button>
                            <p className="text-sm font-light text-gray-500 dark:text-gray-400">
                                Already have an account?{" "}
                                <Link
                                    to={"/login"}
                                    className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                                >
                                    Login here
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Register;
