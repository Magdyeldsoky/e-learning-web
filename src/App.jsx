import Header from "./com/Header.jsx";
import Hero from "./com/Hero.jsx";
import Brob from "./com/brob.jsx";
import Corses from "./com/corses.jsx";
import TEstma from "./com/TEstma.jsx";
import Frequ from "./com/Frequ.jsx";
import Footer from "./com/footer.jsx";

const App = () => {
    return (

        <main>
            <Header/>
            <div className="mt-10 mx-10">
                <Hero/>
                <Brob/>
                <Corses/>
                <TEstma/>
                <Frequ/>

            </div>
            <Footer/>

        </main>


    )
}
export default App