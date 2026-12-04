import { RiArrowRightUpLine } from "@remixicon/react";
import { motion } from "motion/react";
import SectionTitle from "./SectionTitle.jsx";
import { benefitItems } from "../data.js";
import { fadeUp, stagger } from "../motion.js";

export default function Benefits() {
  return (
    <section id="about" className="section container">
      <SectionTitle
        title="Benefits"
        description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in."
        link="View All"
      />
      <motion.ul variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefitItems.map((item) => (
          <motion.li key={item.id} variants={fadeUp} className="group flex flex-col rounded-2xl border border-black/5 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="mb-6 flex h-20 w-full items-center justify-center rounded-xl bg-orange-75/70 transition-colors group-hover:bg-orange-75">
              <img src={item.icon} alt="" width={56} height={56} />
            </div>
            <h3 className="text-xl">{item.title}</h3>
            <p className="mt-2 flex-1 text-grey-15/70">{item.text}</p>
            <span className="mt-6 flex h-12 w-12 items-center justify-center self-end rounded-xl border border-white-95 transition-colors group-hover:bg-orange-75" aria-hidden="true">
              <RiArrowRightUpLine size={20} />
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
