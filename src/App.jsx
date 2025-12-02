import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="text-slate-100" dir="rtl" lang="ar">
      <div className="relative min-h-screen overflow-hidden px-4 sm:px-6 lg:px-10 py-10">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 -top-24 h-64 w-64 rounded-full bg-purple-600/30 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-[140px]" />
          <div className="absolute inset-0 bg-hero-gradient opacity-30" />
        </div>

        <header className="relative mb-12 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-300">Marketing Specialist & Campaign Manager</p>
              <h1 className="text-2xl font-bold text-white">Mohammed Al-Baqer Kareem</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 px-3 py-1 backdrop-blur">قريبا</span>
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02]"
              >
                تواصل الآن
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-300">
            <span className="rounded-full bg-white/5 px-3 py-1">إدارة حملات إعلانية</span>
            <span className="rounded-full bg-white/5 px-3 py-1">تسويق رقمي</span>
            <span className="rounded-full bg-white/5 px-3 py-1">Front-end</span>
          </div>
        </header>

        <main className="relative space-y-24">
          <Hero />
          <About />
          <Services />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
