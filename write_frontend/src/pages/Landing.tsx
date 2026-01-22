import Footer from "@/components/shared/Footer"
import Navbar from "@/components/shared/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useTokenCheck } from "@/hooks/useTokenCheck"
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

const Landing = () => {
    const navigate = useNavigate()
    const isAuthenticated = useTokenCheck()


    useEffect(() => {
        if (isAuthenticated) {
            navigate("/home")
        }
    }, [isAuthenticated, navigate])
    const features = [
        {
            id: 1,
            title: "Clean Writing Experience",
            content: "A distraction - free editor focused on words, not tools."
        },
        {
            id: 2,
            title: " Full Control",
            content: "Edit or update your posts anytime.Your content stays yours."
        },
        {
            id: 3,
            title: "Simple Reading",
            content: "No popups, no clutter — just readable content."
        }
    ]
    return (
        <div className="px-28">
            <Navbar />
            <div className=" mt-20 space-y-6">
                <h1 className="text-2xl text-center font-bold">"Transform the way you share your ideas — publish, manage, and grow your content effortlessly."</h1>
                <p className="text-muted-foreground text-sm text-center">
                    "Our platform makes blogging smarter. Schedule posts, track engagement, and collaborate seamlessly. Whether you’re a passionate writer, an influencer, or a professional creator, everything you need to reach your audience is just a click away."
                </p>
            </div>
            <div className="flex   items-center justify-center mt-8 space-x-8 ">
                <Button>Get Started for Free</Button>
                <Button variant={'secondary'}>Learn More</Button>
            </div>
            <div className="mt-24">
                <h2 className="text-xl font-semibold text-center mb-10">
                    Why writers choose us
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature) => (
                        <Card key={feature.id}>
                            <CardHeader>
                                <CardTitle>{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    {feature.content}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
            <div className="mt-32 text-center space-y-4">
                <h2 className="text-xl font-semibold">How it works</h2>
                <p className="text-muted-foreground text-sm">
                    Start writing in minutes — no setup required.
                </p>

                <div className="flex justify-center gap-10 mt-8 text-sm">
                    <div>✍️ Write</div>
                    <div>🚀 Publish</div>
                    <div>📖 Read</div>
                </div>
            </div>
            <div className="mt-40 text-center space-y-6">
                <h2 className="text-2xl font-bold">
                    Ready to publish your first blog?
                </h2>
                <p className="text-muted-foreground text-sm">
                    Join writers who value clarity and simplicity.
                </p>
                <Button size="lg">Start Writing</Button>
            </div>
            <Footer />
        </div>
    )
}

export default Landing
