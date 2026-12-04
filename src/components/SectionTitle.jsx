import { motion } from "motion/react";
import { fadeUp, stagger } from "../motion.js";

export default function SectionTitle({ eyebrow, title, description, link }) {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-2xl">
        <motion.span variants={fadeUp} className="mb-3 inline-block rounded-full bg-orange-90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-50">
          {eyebrow ?? title}
        </motion.span>
        <motion.h2 variants={fadeUp}>{title}</motion.h2>
        <motion.p variants={fadeUp} className="mt-3 text-grey-15/70">{description}</motion.p>
      </div>
      {link && (
        <motion.a variants={fadeUp} href="#" className="second-bn shrink-0 self-start text-center md:self-auto">
          {link}
        </motion.a>
      )}
    </motion.div>
  );
}
