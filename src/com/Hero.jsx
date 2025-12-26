import logo from '../../public/images/shape-1.png';
import logo2 from '../../public/images/shape-2.png';
import {heroLogos} from "../data.js";
import banar from "../../public/images/hero-banner.png";
import Marquee from "react-fast-marquee";
import {RiPlayFill} from "@remixicon/react";
import {motion} from "motion/react"
import * as variants from "../motion/animations";


const Hero = () => {
    return (
        <section className="">
            <motion.div
                variants={variants.staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{once:true}}>


            <div className="mt-[50px] md:mt-20 text-center">
                <div className="rabelative max-w-max mx-auto pt-8 pl-1 ">
                    <div className="">
                    <motion.span variants={variants.fadrUp} className="">
                        <img src={logo} alt="logo" width={20} height={43}/>
                    </motion.span>
                    </div>
                    <div className="mb-3 flex justify-center items-center gap-1 px-3 py-1 border-1 rounded-2xl">
                    <motion.span variants={variants.fadrUp} className="">
                        <img src={logo2} alt="logo" width={30} height={48}/>

                    </motion.span>
                        <motion.h1 variants={variants.fadrUp} className="font-semibold text-xl ">
                            <span className="text-orange-50 font-semibold text-xl">Unlock</span> Your Creative Potential
                        </motion.h1>
                    </div>
                </div>
                <motion.p variants={variants.fadrUp} className="font-semibold text-lg ">
                    with Online Design and Development Courses.
                </motion.p>
                <motion.p variants={variants.fadrUp}>
                    Learn from Industry Experts and Enhance Your Skills.
                </motion.p>
                <div  className="flex gap-7 justify-center m-3 max-lg:flex-col max-lg:items-center">
                    <motion.button variants={variants.fadrUp} className="first-bn">
                        Explore Courses
                    </motion.button>
                    <motion.button variants={variants.fadrUp} className="second-bn">
                        View Pricing
                    </motion.button>
                </div>
                <div className="relative overflow-hidden lg:mt-[100px]">
                    <div className="flex gap-4 my-3 mx-10 justify-center thaaa justify-center ">
                        {heroLogos.map((hero) => (
                            <div key={hero.id} className="">
                                <img className="max-lg:w-[100px]" src={hero.img} alt="hero" width={hero.width}/>
                            </div>
                        ))}
                    </div>
                    <div className="absolute top-0 left-0 bg-gradient-to-1
                    from-white-97 via-white-97/80 to-transparent w-70 h-full z-10 pointer-events-none"/>
                </div>

            </div>
            <motion.figure variants={variants.fadrIn} className="relative justify-center bg-cover">
                <div className="flex justify-center">
                    <img className="rounded-2xl " src={banar} width={920}/>

                </div>

                <span className="absolute top-1/2 rounded-2xl mma bg-white left-6/13 ">
                   <RiPlayFill size={30}/>
                </span>


            </motion.figure>
            </motion.div>
        </section>
    )

}
export default Hero