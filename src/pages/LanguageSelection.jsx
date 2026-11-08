const LanguageSelection = () => {
    return ( 
        <section className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-text">Choose Your Languages</h2>
                    <p className="text-muted mt-3">Tell us what you already speak and what you want to learn.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="border border-slate-200 rounded-2xl p-6">
                        <p className="text-muted mb-3">I understand</p>
                        <select name="" id="" className="w-full border border-slate-300 rounded-lg p-3">
                            <option value="">English</option>
                            <option value="">French</option>
                            <option value="">Spanish</option>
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