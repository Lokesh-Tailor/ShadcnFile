import HeroSection from "../layout/herosection";
import Cardcommunity from "./community";
import Cardcraving from "./craving";
import Navbar from "./navbar";
import ExploreMore from "./exploremore";
import Trendingnow from "./trendingnow";
import DontMiss from "./dontmiss";
import Moreidea from "./moreidea";
import Itemlayout from "./itemlayout";
import Favorites from "./favorites";
import Footer from "./footer";
// import Theme from "./theme-provider";

function Page() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <Cardcommunity />
      <Cardcraving />
      <ExploreMore />
      <Trendingnow />
      <DontMiss />
      <Moreidea />
      <Itemlayout />
      <Favorites />
      <Footer/>
      {/* <Theme/> */}
    </>
  );
}

export default Page;
