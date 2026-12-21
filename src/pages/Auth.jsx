import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { registerUser, loginUser } from "../services/authService";

const Auth = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        await loginUser(formData.email, formData.password);
      } else {
        await registerUser(
          formData.name,
          formData.email,
          formData.password
        );
      }

      navigate("/");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const [searchParams] = useSearchParams();
  const [isLogin, setIsLogin] = useState(searchParams.get("mode") !== "signup");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex bg-white">


    {/* left section   */}
    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-indigo-700 via-purple-700 to-indigo-900 text-white p-16 flex-col justify-between">

      <h1 className="text-3xl font-bold">Lingua<span className="text-purple-300">Learn</span></h1>

      <div className="max-w-lg">
        <span>🌍Learn without boundaries</span>
        <h2 className="text-5xl font-bold leading-tight mt-8">
          Speak a new language.
          <span className="text-purple-300">{" "}Discover a new world.</span>
        </h2>

        <p className="text-indigo-100 mt-6 text-lg leading-relaxed">
          Start your journey towards fluency. Learn at your own pace, connect with new cultures and confidence.
        </p>

        <div className="flex gap-3 mt-10">
          <div className="bg-white/10 rounded-xl p-4">
            <h3 className="">
              20+
            </h3>
            <p className="text-sm text-indigo-200">Languages</p>
          </div>
          <div className="bg-white/10 rounded-xl p-4">
            <h3 className="text-2xl font-bold">24/7</h3>
            <p className="text-sm text-indigo-200">Learning</p>
          </div>
        </div>
      </div>

      <p className="text-indigo-200 text-sm">2026 LinguaLearn. All rights reserved.</p>

    </div>

    {/* right section */}
    <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md pt-16">

        {/* mobile logo */}
        <h1 className="lg:hidden text-3xl font-bold text-indigo-700 mb-12">Lingua<span className="text-purple-600">Learn</span></h1>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {isLogin ? "Welcome back! 👋" : "Create your account"}
          </h2>
          <p>
            {isLogin ? "Sign in continue your language journey." : "Join LinguaLearn and start learning today."}
          </p>
        </div>

        {/* auth tabs */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
          <button onClick={() => setIsLogin(true)} className={`w-1/2 py-3 rounded-lg font-semibold transition ${ isLogin ? "bg-white text-indigo-700 shadow" : "text-gray-500"}`}>
            Sign In
          </button>
          <button onClick={() => setIsLogin(false)} className={`w-1/2 py-3 rounded-lg font-semibold transition ${!isLogin ? "bg-white text-indigo-700 shadow" : "text-gray-500"}`}>Sign Up</button>
        </div>


        {/* form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" required className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"/>
            </div>
          )}

          <div>
            <label htmlFor="" className="block text-sm font-medium mb-2">Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"/>
            
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Password</label>
              {isLogin && (
                <button className="text-sm text-indigo-600 hover:text-indigo-800">Forgot password</button>
              )}
            </div>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" required className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-20 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-3 text-sm text-indigo-600">{showPassword ? "hide" : "show"}</button>
            </div>
          </div>

          {!isLogin && (
            <div className="flex items-start gap-2 text-sm text-gray-500">
              <input type="checkbox" className="mt-1 accent-indigo-600" />
              <p>I agree to the Terms of Service and Privacy Policy.</p>
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl shadow-lg transition">
            {loading ? "Please wait..."
              : isLogin ? "Sign In"
                : "Create Account"}
</button>

        </form>

        {/* divider */}

        <div className="flex items-center gap-4 my-7">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="text-sm text-gray-400">Or continue</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        {/* google button */}
        <button className="w-full border border-gray-200 py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition"><span className="font-bold text-lg text-blue-600">G</span><span className="font-bold text-lg text-blue-700">Continue with Google</span></button>
        <p className="text-center text-sm text-gray-500 mt-8">{isLogin ? "Don't have an account?" : "Already have an account?"}



          <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-indigo-600 font-semibold ml-2" >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </div>
    </div>
    </div>

  )
}

export default Auth