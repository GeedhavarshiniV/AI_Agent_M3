import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CONTENT_TYPES = [
  {
    id: "linkedin",
    icon: "💼",
    title: "LinkedIn Post",
    description: "Professional posts that build your personal brand and drive engagement",
    color: "from-blue-500 to-cyan-500",
    shadow: "shadow-blue-500/20",
    border: "border-blue-500/20",
    tag: "Most Popular",
  },
  {
    id: "email",
    icon: "📧",
    title: "Professional Email",
    description: "Clear, compelling emails for outreach, follow-ups and announcements",
    color: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/20",
    border: "border-emerald-500/20",
    tag: null,
  },
  {
    id: "adcopy",
    icon: "📢",
    title: "Ad Copy",
    description: "High-converting ad copy for Google, Meta, and social platforms",
    color: "from-orange-500 to-red-500",
    shadow: "shadow-orange-500/20",
    border: "border-orange-500/20",
    tag: "High ROI",
  },
  {
    id: "blog",
    icon: "📝",
    title: "Blog Post",
    description: "SEO-friendly blog articles that inform, engage and rank on search",
    color: "from-violet-500 to-fuchsia-500",
    shadow: "shadow-violet-500/20",
    border: "border-violet-500/20",
    tag: null,
  },
];

export default function Home({ theme, toggleTheme }) {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const dark = theme === "dark";

  const filtered = CONTENT_TYPES.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`min-h-screen transition-colors duration-500 ${dark ? "bg-[#0a0a0f] text-white" : "bg-[#f5f3ff] text-[#1a1a2e]"}`}>

      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 ${dark ? "bg-violet-700" : "bg-violet-300"}`} />
        <div className={`absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full blur-[100px] opacity-15 ${dark ? "bg-fuchsia-700" : "bg-fuchsia-200"}`} />
      </div>

      {/* Navbar */}
      <nav className={`relative z-10 flex items-center justify-between px-8 py-5 border-b ${dark ? "border-white/5" : "border-slate-200"}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-violet-500/30">
            ✦
          </div>
          <span className={`font-bold text-xl tracking-tight ${dark ? "text-white" : "text-[#1a1a2e]"}`}>
            APP NAME
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-200 border ${
              dark ? "bg-white/5 border-white/10 hover:bg-white/10 text-yellow-300" : "bg-black/5 border-black/10 hover:bg-black/10 text-slate-600"
            }`}
          >
            {dark ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => navigate("/")}
            className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
              dark ? "bg-white/5 border-white/10 hover:bg-white/10 text-slate-300" : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600"
            }`}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main */}
      <div className={`relative z-10 max-w-5xl mx-auto px-6 py-14 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black tracking-tight mb-3">
            What would you like to{" "}
            <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              create?
            </span>
          </h1>
          <p className={`text-base ${dark ? "text-slate-400" : "text-slate-500"}`}>
            Choose a content type to get started
          </p>
        </div>

        {/* Search */}
        <div className="flex justify-center mb-10">
          <div className={`relative w-full max-w-sm`}>
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search content types..."
              className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm border outline-none transition-all focus:ring-2 focus:ring-violet-500/40 ${
                dark ? "bg-white/5 border-white/10 text-white placeholder-slate-500" : "bg-white border-slate-200 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filtered.map((item, i) => (
            <button
              key={item.id}
              onClick={() => navigate(`/generate/${item.id}`)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              className={`relative text-left rounded-2xl border p-6 transition-all duration-300 group ${
                dark
                  ? `bg-white/3 hover:bg-white/7 border-white/8 hover:${item.border} ${hovered === item.id ? item.shadow : ""}`
                  : `bg-white hover:bg-slate-50 border-slate-200 ${hovered === item.id ? item.shadow : ""}`
              } shadow-lg hover:shadow-xl hover:-translate-y-1`}
              style={{
                animationDelay: `${i * 80}ms`,
              }}
            >
              {/* Tag */}
              {item.tag && (
                <span className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded-full bg-gradient-to-r ${item.color} text-white`}>
                  {item.tag}
                </span>
              )}

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                {item.icon}
              </div>

              {/* Text */}
              <h3 className={`font-bold text-lg mb-2 ${dark ? "text-white" : "text-slate-800"}`}>
                {item.title}
              </h3>
              <p className={`text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-500"}`}>
                {item.description}
              </p>

              {/* Arrow */}
              <div className={`mt-4 flex items-center gap-1 text-sm font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent transition-all duration-200 group-hover:gap-2`}>
                Get started <span>→</span>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className={`text-lg ${dark ? "text-slate-500" : "text-slate-400"}`}>
              No content types found for "<span className="text-violet-400">{search}</span>"
            </p>
          </div>
        )}
      </div>
    </div>
  );
}