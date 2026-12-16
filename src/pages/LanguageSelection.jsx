const LanguageSelection = () => {
    return ( 
        <section className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-text">Choose Your Languages</h2>
                    <p className="text-muted mt-3">Tell us what you already speak and what you want to learn.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
                        <label htmlFor="known-language" className="mb-3 block text-muted">I understand</label>
                        <select id="known-language" name="known-language" className="w-full rounded-lg border border-slate-300 bg-white p-3">
                            <option value="english">English</option>
                            <option value="french">French</option>
                            <option value="spanish">Spanish</option>
                        </select>
                    </div>

                    <div className="rounded-2xl border border-slate-200 p-5 sm:p-6">
                        <label htmlFor="learning-language" className="mb-3 block text-muted">I want to learn</label>
                        <select id="learning-language" name="learning-language" className="w-full rounded-lg border border-slate-300 bg-white p-3">
                            <option value="spanish">Spanish</option>
                            <option value="french">French</option>
                            <option value="english">English</option>
                        </select>
                    </div>
                </div>

                <div className="text-center mt-8">
                    <button className="bg-primary text-white px-8 py-3 rounded-lg">Continue</button>
                </div>
            </div>
        </section>
     );
}
 
export default LanguageSelection;