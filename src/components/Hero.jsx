import { motion } from "framer-motion";
import profileImg from "../assets/me.png";

const fadeIn = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
};

function Hero() {
  return (
    <section id="home" className="relative">
      <div className="absolute inset-0 rounded-3xl border border-white/5 bg-white/5 backdrop-blur-xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-soft sm:px-10">
        <div className="pointer-events-none absolute -left-12 top-10 h-48 w-48 rounded-full bg-purple-500/30 blur-[100px]" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-blue-400/25 blur-[120px]" />

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            className="space-y-6 text-right"
            initial="initial"
            animate="animate"
            variants={{ animate: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300" {...fadeIn}>
              تسويق رقمي | إعلانات | برمجة
            </motion.p>

            <motion.h2
              className="text-4xl font-extrabold leading-tight text-white sm:text-5xl"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
            >
              محمد الباقر كريم
            </motion.h2>

            <motion.p
              className="text-lg text-slate-200 sm:text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.92 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
            >
              مسوّق – مدير حملات إعلانية – ومتعلم لغات برمجة
            </motion.p>

            <motion.p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-8" {...fadeIn}>
              أضع خبرتي التسويقية مع شغفي بالتقنية لبناء استراتيجيات إعلانية تنمو بالأعمال، مع تعلم متواصل لأدوات
              البرمجة الحديثة.
            </motion.p>

            <motion.div className="flex flex-wrap justify-end gap-3" {...fadeIn}>
              {["Svelte", "React", "JavaScript", "C#"].map((skill) => (
                <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
                  {skill}
                </span>
              ))}
            </motion.div>

            <motion.div className="flex justify-end" {...fadeIn}>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02] active:scale-[0.99]"
              >
                اكتشف المزيد عني
                <span aria-hidden>↗</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-purple-900/40 via-purple-600/20 to-blue-700/30 p-3 shadow-soft sm:h-72 sm:w-72">
              <div className="absolute -left-6 top-8 h-24 w-24 rounded-full bg-purple-400/30 blur-2xl" />
              <div className="absolute right-0 -bottom-8 h-24 w-24 rounded-full bg-blue-400/30 blur-2xl" />
              <div className="relative flex h-full items-center justify-center rounded-2xl bg-slate-900/60 p-4 backdrop-blur">
                <img
                  src={profileImg}
                  alt="Mohammed Al-Baqer Kareem"
                  className="h-full w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
