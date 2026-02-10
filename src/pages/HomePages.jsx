
import Layout from "../component/Layout";
import HeroSection from "../component/HeroSection";
import Category from "../component/Category";
import HomePageProductCard from "../component/HomePageProductCard";
import Track from "../component/Track";
import Testimonial from "../component/Testimonial";
import Loader from "../component/Loader";
const HomePages = () => {
 
  return (
     <Layout>
     <HeroSection/>
       <Category />
      <HomePageProductCard/>
      <Track/>
      <Testimonial/>
    <Loader/>
    </Layout>


  );

}

export default HomePages