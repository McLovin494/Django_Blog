const Footer = () => {
    return (
        <footer className="mt-40  border-t pt-10 pb-6">
            <div className="flex flex-col md:flex-row justify-between gap-10">

                <div className="space-y-2 max-w-sm">
                    <h3 className="font-semibold text-lg">Write</h3>
                    <p className="text-sm text-muted-foreground">
                        A simple platform to write, publish, and read meaningful blogs
                        without distractions.
                    </p>
                </div>

                <div className="flex gap-20">
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium">Product</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                            <li>Explore</li>
                            <li>Write</li>
                            <li>Features</li>
                        </ul>
                    </div>

                    <div className="space-y-2">
                        <h4 className="text-sm font-medium">Company</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                            <li>About</li>
                            <li>Privacy</li>
                            <li>Terms</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="mt-10 text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} Write. All rights reserved.
            </div>
        </footer>
    )
}

export default Footer
