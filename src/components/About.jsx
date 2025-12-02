import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="relative rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-soft backdrop-blur sm:px-10">
      <div className="pointer-events-none absolute -left-6 -top-10 h-36 w-36 rounded-full bg-purple-500/20 blur-[90px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-28 w-28 rounded-full bg-blue-400/20 blur-[90px]" />
      <motion.div
        className="relative max-w-4xl space-y-4 text-right"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">من أنا؟</p>
        <h3 className="text-3xl font-bold text-white sm:text-4xl">نبذة مختصرة</h3>
        <p className="text-lg leading-9 text-slate-200">
          أنا محمد الباقر كريم، أعمل في مجال التسويق وإدارة الحملات الإعلانية، وأتعلم لغات البرمجة لبناء مسار مهني يجمع
          بين التقنيات الحديثة والمهارات التسويقية.
        </p>
      </motion.div>
    </section>
  );
}

export default About;
