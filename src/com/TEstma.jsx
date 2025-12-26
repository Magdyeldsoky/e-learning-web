import Title from "./title.jsx";
import {testimonialsItems} from "../data.js"
import {Swiper, SwiperSlide} from "swiper/react";
import {motion} from "motion/react"
import * as variants from "../motion/animations";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {RiArrowLeftLine, RiArrowRightLine, RiArrowRightUpLine} from "@remixicon/react";
import {Autoplay, Navigation} from "swiper/modules";


const TEstma = () => {
    return (

        <>
            <section>
                <Title
                    title="Our Testimonials"
                    description="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in.
"
                    link="View All
"/>

            </section>
            <motion.div variants={variants.staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{once: true}}>
            <Swiper

                modules={[Autoplay, Navigation, ]}
                    spaceBetween={25}
            loop={true}
            navigation={
                {
                    prevEl: ".prev-bn",
                    nextEl: ".next-bn",
                }

            } breakpoints={{
                640:{slidesPerView: 1,},
                768:{slidesPerView: 1.5,},
                1024:{slidesPerView: 2.5,},
            }}>
                {testimonialsItems.map((item) => (
                    <SwiperSlide className="bg-white p-2 rounded-xl shadow-xl" key={item.id}>
                        <div>
                            <motion.p variants={variants.fadrUp}  className="font-mono m-2 text-[16px]">{item.text}</motion.p>
                        </div>
                        <div className="flex justify-around items-center max-md:flex-col  gap-2" key={item.id}>
                            <div className=" w-1/2 flex items-center gap-5">
                                <motion.img variants={variants.fadrIn} className="rounded-4xl" src={item.img} alt={item.author} width={50} height={50}/>
                                <motion.h1 variants={variants.fadrUp}>{item.author}</motion.h1>
                            </div>
                            <motion.button variants={variants.fadrIn} className="second-bn w-50"> Read Full Story</motion.button>
                        </div>

                    </SwiperSlide>))}

            </Swiper>
            </motion.div>
            <div className="mt-2 flex justify-center items-center gap-2">
                <motion.button variants={variants.fadrIn} className="prev-bn bg-orange-75 p-1 rounded-lg hover:bg-orange-97 transition-colors">
                    <RiArrowLeftLine size={20}/>
                </motion.button>
                <motion.button variants={variants.fadrIn} className="next-bn bg-orange-75 p-1 rounded-lg hover:bg-orange-97 transition-colors">
                    <RiArrowRightLine size={20}/>
                </motion.button>
            </div>

        </>)

}
export default TEstma
