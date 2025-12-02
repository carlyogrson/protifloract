import { motion } from "framer-motion";

const services = [
  { title: "إدارة الحملات الإعلانية", desc: "تخطيط وتنفيذ وتحسين الحملات مدفوعة الأجر لزيادة العائد." },
  { title: "تصميم المحتوى", desc: "صياغة رسائل بصرية ونصية متناسقة تعزز الهوية الرقمية." },
  { title: "بناء مواقع بسيطة (Frontend)", desc: "تصميم صفحات هبوط حديثة مدعومة بـ React و Svelte." },
  { title: "استشارات تسويقية", desc: "تحليل السوق ووضع استراتيجيات نمو قابلة للتنفيذ." },
];

function Services() {
  return (
    <section id="services" className="relative space-y-8 rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-soft backdrop-blur sm:px-10">
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 via-transparent to-white/0" />
      <div className="relative flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">ماذا أقدم؟</p>
          <h3 className="text-3xl font-bold text-white sm:text-4xl">خدمات مختارة</h3>
        </div>
        <span className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-200 sm:inline-block">
          جاهز للتعاون
        </span>
      </div>

      <div className="relative grid gap-5 md:grid-cols-2">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-6 shadow-lg transition hover:-translate-y-1 hover:border-purple-400/30"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08 * index, ease: "easeOut" }}
          >
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-purple-500/10 blur-2xl transition duration-500 group-hover:bg-purple-400/25" />
            <div className="relative space-y-3 text-right">
              <h4 className="text-xl font-semibold text-white">{service.title}</h4>
              <p className="text-sm leading-relaxed text-slate-200">{service.desc}</p>
              <div className="text-xs font-semibold text-purple-200/80">المزيد قريباً</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Services;
