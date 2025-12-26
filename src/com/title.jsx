import {motion} from "motion/react"
import * as variants from "../motion/animations";
const Title = (prop) => {

    return (
        <motion.div variants={variants.staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                    className="flex items-center justify-between flex-wrap m-2">
            <div className="flex flex-col gap-2">
                <motion.h1 variants={variants.fadrUp} className="font-semibold text-xl">
                    {prop.title}
                </motion.h1>
                <motion.p variants={variants.fadrUp} className="font-mono max-w-[640px]">{prop.description}</motion.p>
            </div>
            <motion.button variants={variants.fadrUp} className="second-bn max-lg:w-[200px] max-lg:my-2 " > {prop.link} </motion.button>


        </motion.div>
    )

}
export default Title;