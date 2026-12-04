import { motion } from "motion/react";
import SectionTitle from "./SectionTitle.jsx";
import { coursesSecItems } from "../data.js";
import { fadeUp, stagger } from "../motion.js";

export default function Courses() {
  return (
    <section id="courses" className="section container">
      <SectionTitle
        title="Our Courses"
        description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
        link="View All"
      />
      <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} className="grid gap-6 md:grid-cols-2">
        {coursesSecItems.map((item) => (
          <motion.li key={item.id} variants={fadeUp} className="flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <img className="aspect-[16/9] w-full rounded-xl object-cover" src={item.img} alt={item.title} loading="lazy" />
            <div className="flex flex-1 flex-col gap-3 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <ul className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <li key={t.tag} className="rounded-full border border-orange-70 bg-orange-90 px-3 py-1 text-sm font-medium">{t.tag}</li>
                  ))}
                </ul>
                <span className="font-semibold">{item.instructor}</span>
              </div>
              <h3 className="text-xl">{item.title}</h3>
              <p className="flex-1 text-grey-15/70">{item.text}</p>
              <a href="#" className="mt-2 rounded-xl bg-white-95 py-3 text-center font-semibold transition-colors hover:bg-orange-90 hover:text-orange-50">Get it now</a>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
