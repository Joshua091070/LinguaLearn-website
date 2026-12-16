import heroImage from "../assets/heroimage.png"

const Hero = () => {
    return (
        <section className="relative isolate min-h-screen overflow-hidden bg-white">
            <div className="absolute inset-0">
                <img src={heroImage} alt="People learning a language" className="h-full w-full object-cover object-[68%_center] sm:object-center" />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white/20 sm:bg-gradient-to-r sm:from-white sm:via-white/90 sm:to-transparent" />

            <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center px-5 py-24 sm:px-8 md:grid-cols-2 md:gap-12 md:py-20">
                <div className="max-w-2xl">
                    <span className="mb-6 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-primary">Learn Without Limits</span>
                    <h1 className="text-4xl font-bold leading-tight text-text sm:text-5xl">Learn a New Language. <span className="font-semibold text-secondary">Connect With The World.</span></h1>

                    <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">Learn languages through interactive lessons, conversations and personalized practice.</p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <button className="rounded border border-secondary bg-secondary px-6 py-3 font-medium text-white transition-all duration-500 hover:border-slate-300 hover:bg-transparent hover:text-gray-900">Start Learning</button>

                        <button className="rounded border border-slate-300 px-6 py-3 font-medium text-text hover:bg-white">Explore Languages</button>
                    </div>
                </div>

                {/* right */}
                <div className="flex justify-center">
                    {/* <div className="bg-white rounded-3xl shadow-xl w-full max-w-md">
                        <div className="text-center">
                            <div className="text-5xl mb-6">🌍
                                <div>
                                    <h2 className="text-2xl-font-bold text-text">What do you want to learn?</h2>
                                    <p className="text-muted mt-2">
                                        Choose a language and start your journey
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
     );
}
 
export default Hero;