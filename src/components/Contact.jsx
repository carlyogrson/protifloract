import { motion } from "framer-motion";

const links = [
  {
    label: "WhatsApp",
    href: "https://wa.me/964",
    colors: "from-green-500 to-emerald-500",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/",
    colors: "from-pink-500 to-orange-400",
  },
  {
    label: "Email",
    href: "mailto:hello@example.com",
    colors: "from-blue-500 to-indigo-500",
  },
];

function Contact() {
  return (
    <section id="contact" className="relative rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-soft backdrop-blur sm:px-10">
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 via-transparent to-white/0" />
      <div className="relative space-y-6 text-right">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">تواصل معي</p>
          <h3 className="text-3xl font-bold text-white sm:text-4xl">دعنا نبدأ العمل</h3>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            اختر الطريقة الأنسب لك، وسأعود إليك بأسرع وقت لمناقشة مشروعك القادم أو احتياجاتك التسويقية.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {links.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r ${link.colors} px-5 py-4 text-center text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02] active:scale-[0.99]`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 * index }}
            >
              {link.label}
              <span aria-hidden className="transition duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
