import Title from "./title.jsx";
import {benefitItems} from "../data.js"
import {RiArrowRightUpLine} from "@remixicon/react";
import {motion} from "motion/react"
import * as variants from "../motion/animations";

const Bromo = () => {
    return (
        <>
            <section className="section mb-5">
                <Title
                    title="Benefits"
                    description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
"
                    link="View All
"/>
            </section>

            <motion.div variants={variants.staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{once: true}}
                        className="grid gap-5 md:grid-cols-2 md:grid-cols-3 ">
                {benefitItems.map((item) => (
                    <div className="bg-white p-10 flex flex-col gap-5 rounded-xl  ">
                        <div className="flex flex-col items-center justify-center  ">

                            <motion.div variants={variants.fadrUp} className="bg-orange-75 w-[55%] h-24 mx-auto flex justify-center rounded-xl mb-8  items-center ">
                                <img src={item.icon} alt={item.title} width={64}
                                     height={64}/>
                            </motion.div>
                            <div className="flex flex-col items-center justify-center  ">
                                <motion.h1 variants={variants.fadrUp}>{item.title}</motion.h1>
                                <motion.p variants={variants.fadrUp}>{item.text}</motion.p>
                            </div>
                            <motion.div variants={variants.fadrUp} className="hover:bg-orange-75 transition-colors mt-auto ml-auto border border-white-95 w-14 h-14 flex items-center justify-center rounded-xl shadow-2xl ">
                               <button className=""><RiArrowRightUpLine size={20}/></button>
                            </motion.div>

                        </div>

                    </div>
                ))}

            </motion.div>
        </>
    )

}
export default Bromo