import {contactInfo, footerLists, socialIcons} from "../data.js";
import iconn from "../../public/images/logo.png" ;

import {motion} from "motion/react"
import * as variants from "../motion/animations";

const Footer = () => {
    return (<motion.footer variants={variants.staggerContainer}
                           initial="hidden"
                           viewport={{once: true}}
                           whileInView="show"
                           className=" px-7 pt-14 pb-8 bg-white mt-20 rounded-xl ">
        <motion.div variants={variants.fadrIn} className="container">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <div className="">

                    <div>
                        <img className="img-fluid" src={iconn} width={120} height={50}/>
                    </div>
                    <div className="flex flex-col gap-3 mt-2">
                        {contactInfo.map(item => (<a className="flex hover:text-orange-70/80 transition-colors" href=" #" key={item.id}>
                            {<item.icon/>}
                            {item.label}
                        </a>))}
                    </div>
                </div>
                {footerLists.map(item => (<div key={item.id}>
                    <p className="font-bold text-xl">{item.title}</p>
                    <ul>
                        {item.links.map((item, index) => (<li  key={index} className="" href=" #" key={item.id}>
                                <a href="#" className="flex hover:text-orange-70/80 transition-colors ">{item.label}</a>
                            </li>

                        ))}
                    </ul>

                </div>))}
                <div>
                    <p className="font-bold text-xl">Social profiles</p>
                    <div className="flex items-center gap-3 justify-center w-[150px]">
                        {socialIcons.map(item => (<button className="bg-orange-90 p-2 rounded-xl hover:bg-orange-75 transition-colors">
                            <a href="#">{<item.icon/>}</a>
                        </button>))}
                    </div>
                </div>
            </div>
        </motion.div>
    </motion.footer>)
}
export default Footer;