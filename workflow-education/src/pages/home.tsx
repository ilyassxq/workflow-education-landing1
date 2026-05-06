import { motion } from "framer-motion";

import heroImg from "@assets/3ae01fab-d6c8-499c-be0a-6e8a314bf3f0_1778059576451.jpg";
import splitImg from "@assets/59e2ae36-aea2-4498-804b-1026674d1184_1778059576452.png";
import stillImg from "@assets/556d4834-755e-40de-bd52-f66e37e9a923_1778059576453.jpg";

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full bg-white text-neutral-900 selection:bg-[#0718f5] selection:text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-6 py-6 lg:px-12 bg-[#0718f5]">
        <div className="font-display font-bold tracking-widest text-sm lg:text-base uppercase text-white" data-testid="text-logo">
          Workflow<span className="opacity-60">.</span>Education
        </div>
        <button className="text-xs tracking-widest uppercase font-semibold text-white/80 hover:text-white transition-colors" data-testid="button-menu">
          Menu
        </button>
      </header>

      <main className="pb-24">
        {/* Hero Section — full-screen photo with text overlay */}
        <section className="relative w-full min-h-[100dvh] flex flex-col justify-end overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <img
              src={heroImg}
              alt="Беркутчи с орлом"
              className="w-full h-full object-cover"
              data-testid="img-hero"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-[#0718f5] opacity-70" />
          </motion.div>

          <div className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto w-full pb-16 lg:pb-24 pt-32">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold text-white text-[clamp(1.75rem,4vw,3rem)]"
              data-testid="text-hero-headline"
            >
              Создавай кинематографичные видео с ИИ
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-lg lg:text-2xl text-neutral-200 max-w-2xl font-light"
              data-testid="text-hero-subheadline"
            >
              Бесплатный мини-курс по AI-режиссуре для креаторов Центральной Азии — от идеи до готового визуала за 3 дня
            </motion.p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 lg:px-12 max-w-3xl mx-auto flex flex-col items-center justify-center text-center mt-24 mb-24">
          <motion.a
            href="https://wa.me/996990090220?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D0%BE%D0%BB%D1%83%D1%87%D0%B8%D1%82%D1%8C%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%8B%D0%B9%20%D1%83%D1%80%D0%BE%D0%BA."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center px-12 py-6 bg-[#25D366] text-black rounded-full font-bold text-xl lg:text-2xl transition-all hover:bg-[#20bd5a] hover:shadow-[0_8px_40px_rgba(37,211,102,0.35)]"
            data-testid="button-whatsapp"
          >
            Написать в WhatsApp
          </motion.a>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm text-neutral-500 font-medium uppercase tracking-widest"
            data-testid="text-cta-subtext"
          >
            Получи бесплатный мини-курс →
          </motion.p>
        </section>

        {/* Objection Handling */}
        <section className="px-6 lg:px-12 max-w-7xl mx-auto mt-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-8"
            >
              <h2 className="text-3xl lg:text-5xl font-display font-bold text-neutral-900">Будущее здесь.<br />Ты готов?</h2>

              <ul className="flex flex-col gap-4" data-testid="list-objections">
                {[
                  "Не нужен опыт в видеопроизводстве — ты учишься режиссёрскому мышлению, а не кнопкам",
                  "Инструменты меняются каждый месяц — не страшно, мы учим пайплайну, который работает с любым AI",
                  "Это не очередной инфокурс — на выходе реальное портфолио из 3 коммерческих работ"
                ].map((text, i) => (
                  <li key={i} className="text-lg lg:text-xl text-white font-sans font-light leading-relaxed p-5 rounded-xl bg-[#0718f5]">
                    {text}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-xl overflow-hidden border border-neutral-200 shadow-[0_8px_40px_rgba(7,24,245,0.08)]"
            >
              <img
                src={splitImg}
                alt="Юрта — Центральная Азия"
                className="w-full aspect-[4/3] object-cover"
                data-testid="img-split"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-xl" />
            </motion.div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="px-6 lg:px-12 max-w-7xl mx-auto mt-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row gap-8 items-end"
          >
            <div className="w-full lg:w-2/3 relative rounded-xl overflow-hidden border border-neutral-200 group shadow-lg">
              <img
                src={stillImg}
                alt="Беркутчи на коне"
                className="w-full aspect-[16/9] object-cover scale-105 group-hover:scale-100 transition-transform duration-1000"
                data-testid="img-proof"
              />
            </div>

            <div className="w-full lg:w-1/3 p-8 rounded-xl bg-[#0718f5] relative overflow-hidden">
              <p className="text-lg lg:text-xl font-sans font-light italic text-white leading-relaxed" data-testid="text-testimonial">
                "Я всегда думал, что кино — это RED, свет на миллион и команда из 20 человек. Через 3 дня я сгенерировал свой первый трейлер, который выглядит как голливудский тизер. Это взрывает мозг."
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm text-white">
                  А
                </div>
                <div>
                  <p className="font-sans font-bold text-white text-sm uppercase tracking-wider">Арман С.</p>
                  <p className="text-xs text-white/60">Креатор, Алматы</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Footer CTA */}
        <section className="px-6 lg:px-12 max-w-4xl mx-auto text-center mt-40 pb-20 border-t border-neutral-200 pt-20">
          <h2 className="text-3xl lg:text-5xl font-display font-bold mb-8 text-neutral-900">
            Хватит смотреть.<br /><span className="text-[#0718f5]">Пора снимать.</span>
          </h2>
          <motion.a
            href="https://wa.me/996990090220?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D0%BE%D0%BB%D1%83%D1%87%D0%B8%D1%82%D1%8C%20%D0%B1%D0%B5%D1%81%D0%BF%D0%BB%D0%B0%D1%82%D0%BD%D1%8B%D0%B9%20%D1%83%D1%80%D0%BE%D0%BA."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center px-10 py-5 bg-[#25D366] text-black rounded-full font-bold text-xl transition-all hover:bg-[#20bd5a] hover:shadow-[0_8px_40px_rgba(37,211,102,0.35)]"
            data-testid="button-whatsapp-footer"
          >
            Написать в WhatsApp
          </motion.a>
        </section>
      </main>
    </div>
  );
}
