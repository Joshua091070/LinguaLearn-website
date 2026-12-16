const HowItWorks = () => {
    return ( 
        <section id="how-it-works" className="scroll-mt-24 py-16 bg-background sm:py-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-text">How LinguaLearn Works</h2>

                    <p className="text-muted mt-3">Start learning in three simple steps.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
                        <div className="text-4xl mb-4">🌍</div>
                        <h3 className="font-xl font-semibold">
                            Choose Your Languages
                        </h3>
                        <p className="text-muted mt-3">Select the language you understand and the language you want to learn.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
                        <div className="text-4xl mb-4">📚</div>
                        <h3>Learn Every Day</h3>
                        <p className="text-muted mt-3">Practice vocabulary, grammar, listening and speaking.</p>
                    </div>

                    <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
                        <div className="text-4xl mb-4">🗣️</div>
                        <h3 className="text-xl font-semibold">Speak Confidently</h3>
                        <p className="text-muted mt-3">Build your confidence through practical language excercises</p>
                    </div>
                </div>
            </div>

        </section>
     );
}
 
export default HowItWorks;