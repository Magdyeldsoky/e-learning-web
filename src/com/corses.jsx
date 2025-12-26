import Title from "./title.jsx";
import {coursesSecItems} from '../data.js';

import {motion} from "motion/react"
import * as variants from "../motion/animations";

const Corses = () => {
    return (<>
        <section className="section">
            <Title
                title="Our Courses"
                description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
"
                link="View All
"/>
        </section>
        <motion.div variants={variants.staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                    className="grid gap-5 rounded-xl md:grid-cols-2 ">
            {coursesSecItems.map((item) => (
                <div className="bg-white rounded-2xl">
                <motion.div variants={variants.fadrIn} className="flex items-center justify-center">
                    <img className="rounded-2xl object-cover" src={item.img} alt={item.title}/>
                </motion.div>
                <div>
                    <div  className="flex justify-between items-center mx-1">
                        <div className="">
                            <h3 className="flex gap-5 m-2">
                                {item.tags.map((tag, index) => (
                                    <motion.span variants={variants.fadrUp}  className="flex justify-center items-center bg-orange-90 border outline outline-amber-300 border-amber-300 p-1.5 rounded-xl shadow max-sm:text-sm " key={index}>
                                        {tag.tag}
                                    </motion.span>
                                ))}
                            </h3>
                        </div>
                        <motion.h3 variants={variants.fadrIn}  className="text-xl max-sm:text-md max-md:text-lg ml-3 ">{item.instructor}</motion.h3>
                    </div >
                    <div className="m-2 flex flex-col gap-2"> <motion.h1 variants={variants.fadrUp} className="text-lg">
                        {item.title}
                    </motion.h1>
                        <motion.p variants={variants.fadrUp}>{item.text}</motion.p></div>

                </div>
                <motion.div variants={variants.fadrIn} className="flex items-center justify-center hover:bg-orange-90 m-3 p-2 rounded-2xl hover:outline-amber-300 bg-gray-200 transition-all duration-300">
                    <button>Get it now</button>
                </motion.div>

            </div>))}
        </motion.div>
    </>)


}
export default Corses;