import logo from '../../public/images/logo.png'
import {RiCloseLine, RiMenuLine, RiOpenaiLine} from "@remixicon/react";
import {navItems} from "../data.js";
import {useState} from "react";

const Header = () => {
    const [isopen, setIsopen] = useState(false)
    const toggleOpen = () => {
        setIsopen(prev => !prev);
    }
    return (
        <header className="w-full py-4 px-2">
            <div className="flex items-center justify-between pb-5 ">
            <a href="#" className="Header__logo">
                <img src={logo} className="Header__logo" width={170} height={50} alt="logo"/>
            </a>
            <nav className={`nabar ${isopen ? "active" : ""}`}>
                <button className="absolute top-1 right-3" onClick={toggleOpen}>
                    <RiCloseLine size={30}/>
                </button>

                <ul className="font-semibold flex flex-col gap-7 text-center">
                    {navItems.map((item) => (
                        <li className="Header__nav-item" key={item.id}><a href="#" className="text-lg hover:text-orange-50 ">{item.label}</a></li>))}

                </ul>
                <button className="first-bn mt-3 max-w-40 w-full">LogIn</button>
            </nav>

                <button className="lg:hidden " onClick={toggleOpen}>
                    <RiMenuLine size={30}/>
                </button>
                <div className=" max-lg:hidden w-[50%] flex items-center justify-center gap-7 ">
                    <ul className="flex items-center justify-between gap-7" >
                        {navItems.map(item => (
                            <li className="Header__nav-item" key={item.id}><a href="#" className="text-lg hover:text-orange-50 ">{item.label}</a></li>
                        ))}
                    </ul>
                    <button className="first-bn">
                        logIn
                    </button>
                </div>
            </div>


        </header>)

}
export default Header