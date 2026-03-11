import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const handleSubmit = () => {
    // TODO: connect to backend /auth/login or /auth/register
    navigate("/home");
  };

  const dark = theme === "dark";

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${dark ? "bg-[#0a0a0f] text-white" : "bg-[#f5f3ff] text-[#1a1a2e]"}`}>
      
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[120px] opacity-30 ${dark ? "bg-violet-700" : "bg-violet-300"}`} />
        <div className={`absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 ${dark ? "bg-fuchsia-700" : "bg-fuchsia-300"}`} />
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full blur-[100px] opacity-10 ${dark ? "bg-indigo-500" : "bg-indigo-300"}`} />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-violet-500/30">
            ✦
          </div>
          <span className={`font-bold text-xl tracking-tight ${dark ? "text-white" : "text-[#1a1a2e]"}`}>
            APP NAME
          </span>
        </div>
        <button
          onClick={toggleTheme}
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-200 border ${
            dark ? "bg-white/5 border-white/10 hover:bg-white/10 text-yellow-300" : "bg-black/5 border-black/10 hover:bg-black/10 text-slate-600"
          }`}
        >
          {dark ? "☀️" : "🌙"}
        </button>
      </nav>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-10">
        <div className={`w-full max-w-5xl flex flex-col lg:flex-row items-center gap-16 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          
          {/* Left — Hero text */}
          <div className="flex-1 text-center lg:text-left">
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-6 border ${
              dark ? "bg-violet-500/10 border-violet-500/20 text-violet-300" : "bg-violet-100 border-violet-200 text-violet-700"
            }`}>
              ✦ AI-Powered Content Creation
            </div>
            <h1 className="text-5xl lg:text-6xl font-black leading-tight tracking-tight mb-6">
              Create content
              <br />
              <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
                that converts.
              </span>
            </h1>
            <p className={`text-lg leading-relaxed max-w-md mx-auto lg:mx-0 mb-8 ${dark ? "text-slate-400" : "text-slate-500"}`}>
              Generate professional LinkedIn posts, emails, ad copy and blog posts in seconds — powered by AI.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {["📝 Blog Posts", "💼 LinkedIn", "📧 Emails", "📢 Ad Copy"].map((f) => (
                <span key={f} className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                  dark ? "bg-white/5 border-white/10 text-slate-300" : "bg-white border-slate-200 text-slate-600"
                }`}>
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Auth card */}
          <div className={`w-full max-w-sm rounded-2xl border p-8 shadow-2xl backdrop-blur-sm ${
            dark ? "bg-white/5 border-white/10 shadow-black/40" : "bg-white border-slate-200 shadow-slate-200/60"
          }`}>
            {/* Tab toggle */}
            <div className={`flex rounded-xl p-1 mb-7 ${dark ? "bg-white/5" : "bg-slate-100"}`}>
              {["Login", "Sign Up"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setIsLogin(tab === "Login")}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    (tab === "Login") === isLogin
                      ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/30"
                      : dark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-4">
              {!isLogin && (
                <div className="flex flex-col gap-1.5">
                  <label className={`text-xs font-semibold ${dark ? "text-slate-400" : "text-slate-500"}`}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`px-4 py-3 rounded-xl text-sm border outline-none transition-all focus:ring-2 focus:ring-violet-500/40 ${
                      dark ? "bg-white/5 border-white/10 text-white placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"
                    }`}
                  />
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-semibold ${dark ? "text-slate-400" : "text-slate-500"}`}>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`px-4 py-3 rounded-xl text-sm border outline-none transition-all focus:ring-2 focus:ring-violet-500/40 ${
                    dark ? "bg-white/5 border-white/10 text-white placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"
                  }`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className={`text-xs font-semibold ${dark ? "text-slate-400" : "text-slate-500"}`}>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className={`px-4 py-3 rounded-xl text-sm border outline-none transition-all focus:ring-2 focus:ring-violet-500/40 ${
                    dark ? "bg-white/5 border-white/10 text-white placeholder-slate-500" : "bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400"
                  }`}
                />
              </div>

              <button
                onClick={handleSubmit}
                className="mt-2 w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-sm shadow-lg shadow-violet-500/30 transition-all duration-200 active:scale-95"
              >
                {isLogin ? "Login →" : "Create Account →"}
              </button>

              {isLogin && (
                <p className={`text-center text-xs ${dark ? "text-slate-500" : "text-slate-400"}`}>
                  Forgot password?{" "}
                  <span className="text-violet-400 cursor-pointer hover:underline">Reset</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}