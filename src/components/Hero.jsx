import heroImage from "../assets/heroimage.png"

const Hero = () => {
    return ( 
        <section className="bg-background-min-h[650px] bg-white relative z-100">


            <div classname="absolute right-0 top-0 h-full w-[65%] hidden md:block">
                <img src={heroImage} alt="people learning language" className="h-full w-full object-cover object-right" />
            </div>
            {/* <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent max-w-7xl mx-auto py-10 px-8 grid md:grid-cols-2 gap-12 items-center"> */}
            <div className="absolute inset-0 max-w-7xl mx-auto py-10 px-8 grid md:grid-cols-2 gap-12 items-center">

                {/* left */}
                <div>
                    <span className="inline-block bg-blue-100 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">Learn Without Limits</span>
                    <h1 className="text-5xl md:text-5xl font-bold text-text leading-tight">Learn a New Language. <span className="text-secondary font-semibold">{" "}Connect With The World.</span></h1>

                    <p className="text-muted text-lg mt-6 max-w-xl">Learn languages through interactive lessons, conversations and personalized practice.</p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <button className="bg-secondary border hover:bg-transparent hover:text-gray-900 hover:border-slate-300 text-white px-6 py-3 rounded font-medium transition-all duration-500">Start Learning</button>

                        <button className="border border-slate-300 text-text px-6 py-3 rounded font-medium hover:bg-white">Explore Languages</button>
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