const Footer = () => {
    return (
        <footer className="mt-20 sm:mt-32 lg:mt-40 border-t border-gray-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
                <div className="flex flex-col md:flex-row justify-between gap-8 sm:gap-10 lg:gap-16">
                    <div className="space-y-3 max-w-xs">
                        <h3 className="font-bold text-lg sm:text-xl text-gray-900">Write.</h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            A simple platform to write, publish, and read meaningful blogs
                            without distractions.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-12 sm:gap-16 lg:gap-20">
                        <div className="space-y-3">
                            <h4 className="text-sm font-semibold text-gray-900">Product</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="hover:text-gray-900 cursor-pointer transition-colors">
                                    Explore
                                </li>
                                <li className="hover:text-gray-900 cursor-pointer transition-colors">
                                    Write
                                </li>
                                <li className="hover:text-gray-900 cursor-pointer transition-colors">
                                    Features
                                </li>
                            </ul>
                        </div>
                        <div className="space-y-3">
                            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
                            <ul className="space-y-2 text-sm text-gray-600">
                                <li className="hover:text-gray-900 cursor-pointer transition-colors">
                                    About
                                </li>
                                <li className="hover:text-gray-900 cursor-pointer transition-colors">
                                    Privacy
                                </li>
                                <li className="hover:text-gray-900 cursor-pointer transition-colors">
                                    Terms
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-200 text-center">
                    <p className="text-xs sm:text-sm text-gray-500">
                        © {new Date().getFullYear()} Write. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;