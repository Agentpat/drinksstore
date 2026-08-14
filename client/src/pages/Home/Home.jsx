import Navbar from "../../components/Navbar/Navbar";

import Hero from "./Hero";
import CategoryExperience from "./CategoryExperience";
import FeaturedProducts from "./FeaturedProducts";
import EverydayPour from "./EverydayPour";
import BrandWall from "./BrandWall";
import OrderYourWay from "./OrderYourWay";

import Footer from "../../components/Footer/Footer";

const Home = () => {
    return (
        <>
            <Navbar />

            <main>
                <Hero />

                <CategoryExperience />

                <FeaturedProducts />

                <EverydayPour />

                <BrandWall />

                <OrderYourWay />
            </main>

            <Footer />
        </>
    );
};

export default Home;