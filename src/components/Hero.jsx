import MarqueeModule from "react-fast-marquee";
import { RiPlayFill } from "@remixicon/react";
import { motion } from "motion/react";
import { heroLogos, asset } from "../data.js";
import { fadeUp, fadeIn, stagger } from "../motion.js";

// The package ships CommonJS, so the component can arrive under .default.
const Marquee = MarqueeModule.default ?? MarqueeModule;

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-10 pt-12 md:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,#ffeacc_0%,transparent_100%)]" />
      <motion.div variants={stagger} initial="hidden" animate="show" className="container text-center">
        <motion.div variants={fadeUp} className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-orange-70 bg-white px-4 py-1.5 shadow-sm">
          <img src={asset("images/shape-2.png")} alt="" width={22} height={22} />
          <span className="text-sm font-semibold sm:text-base">
            <span className="text-orange-50">Unlock</span> Your Creative Potential
          </span>
        </motion.div>
        <motion.h1 variants={fadeUp} className="mx-auto max-w-3xl text-3xl sm:text-5xl lg:text-6xl">
          with Online Design and Development Courses.
        </motion.h1>
        <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-xl text-grey-15/70">
          Learn from Industry Experts and Enhance Your Skills.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="#courses" className="first-bn">Explore Courses</a>
          <a href="#pricing" className="second-bn">View Pricing</a>
        </motion.div>

        <motion.figure variants={fadeIn} className="relative mx-auto mt-14 max-w-4xl">
          <img className="w-full rounded-3xl shadow-2xl shadow-orange-50/20" src={asset("images/hero-banner.png")} alt="Instructor teaching an online design class" width={920} height={520} />
          <span className="mma absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg" aria-hidden="true">
            <RiPlayFill size={30} />
          </span>
        </motion.figure>

        <div className="mt-14">
          <Marquee gradient gradientColor="#f7f7f8" gradientWidth={80} speed={40} autoFill>
            {heroLogos.map((hero) => (
              <img key={hero.id} className="mx-8 w-20 max-w-none opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 sm:mx-10" src={hero.img} alt="" width={hero.width} />
            ))}
          </Marquee>
        </div>
      </motion.div>
    </section>
  );
}
