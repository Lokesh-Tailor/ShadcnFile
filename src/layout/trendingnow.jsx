import { Card, CardContent, CardFooter } from "../components/ui/card";

import Trending1 from "../assets/trendingimage1.png";
import Trending2 from "../assets/trendingimage2.png";
import Trending3 from "../assets/trendingimage3.png";
import Trending4 from "../assets/trendingimage4.png";

function trendingnow() {
  return (
    <>
      <div>
        <h1 className="ml-7 text-3xl mt-5">Trending Now</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-4 sm:p-6">
        {/* Card 1 */}
        <Card className="shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="relative w-full h-64">
            <img
              src={Trending1}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-3">
            <p className=" text-xl ml-2 ">TENDER POT ROAST</p>
          </div>
        </Card>

        {/* Card 2 */}
        <Card className=" shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="relative w-full h-64">
            <img
              src={Trending2}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-3">
            <p className="text-xl ml-2 ">CHOCOLATE MOUSSE</p>
          </div>
        </Card>

        {/* Card 3 */}
        <Card className="shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg  py-0">
          <div className="relative w-full h-64">
            <img
              src={Trending3}
              alt="Hero"
              className="w-full h-full object-cover "
            />
          </div>
          <div className="mb-3">
            <p className="text-xl ml-2 ">BACONY DEVILED</p>
          </div>
        </Card>

        {/* Card 4 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="w-full h-64">
            <img
              src={Trending4}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-3">
            <p className="text-xl ml-2">CARROT CAKE</p>
          </div>
        </Card>
      </div>
    </>
  );
}

export default trendingnow;
