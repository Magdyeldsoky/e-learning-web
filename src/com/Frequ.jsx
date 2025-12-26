import Title from "./title.jsx";
import {faqItems} from "../data.js";
import {RiAddLine, RiXboxFill, RiXingFill} from "@remixicon/react";
import {useState} from "react";

import {motion} from "motion/react"
import * as variants from "../motion/animations";

const Frequ = () => {
    const [Add, setAdd] = useState(faqItems[0].id ?? null);
    const handelCleck = (id) => {
        setAdd(Add === id ? null : id);

    }
    return (

        <section className="section">
            <div className="flex bg-white justify-between p-5 rounded-lg">
                <div>
                    <Title
                        title="Frequently Asked Questions"
                        description="Still you have any questions? Contact our Team via support@skillbridge.com
"
                        link="See All FAQ’s

"/>
                </div>
                <motion.div
                    variants={variants.staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{once: true}}
                    className="bg-white p-5 shadow-2xl rounded-2xl w-200 max-w-max">
                    {faqItems.map((item) => (
                        <div key={item.id}>
                            <div className="flex justify-between items-center mb-3 gap-2">
                                <motion.p variants={variants.fadrUp} className="font-bold">{item.title}</motion.p>
                                <button
                                    className="bg-orange-75 p-1 rounded-xl justify-center flex hover:bg-orange-75/80 transition-colors"
                                    onClick={() => handelCleck(item.id)}>
                                    <RiAddLine className={`transition ${Add === item.id ? "rotate-45" : ""}`}
                                               size={20}/>
                                </button>
                            </div>
                            <div
                                className={`max-h-0 overflow-y-hidden transition-all ${Add === item.id ? "max-h-[200px]" : ""}`}>
                                <p className="font-semibold m-2 text-xs">{item.text}</p>
                            </div>


                        </div>

                    ))}
                </motion.div>
            </div>

        </section>

    )

}
export default Frequ