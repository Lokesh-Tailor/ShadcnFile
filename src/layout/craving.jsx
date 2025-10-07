import { Card } from "../components/ui/card";

import card4 from "../assets/cardimage4.png";
import card5 from "../assets/cardimage5.png";
import card6 from "../assets/cardimage6.png";

export default function Craving() {
  return (
    <>
      <div>
        <h1 className="ml-7 text-3xl mt-5">What We're Craving</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 sm:p-6">

        {/* Card 1 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="relative w-full h-100">
            <img
              src={card4}
              alt="Hero"
              className="w-full h-full object-cover shadow-lg brightness-75"
            />
            <div className="absolute bottom-4 left-4">
              <p className="text-white font-bold text-xs tracking-wider mb-1">COLLECTION</p>
              <h2 className="text-white text-2xl font-bold leading-tight">40 QUICK & EASY <br /> CHICKEN DINNERS</h2>
            </div>
          </div>
        </Card>

        {/* Card 2 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="relative w-full h-100">
            <img
              src={card5}
              alt="Hero"
              className="w-full h-full object-cover shadow-lg brightness-75"
            />
            <div className="absolute bottom-4 left-4">
              <p className="text-white font-bold text-xs tracking-wider mb-1">COLLECTION</p>
              <h2 className="text-white text-2xl font-bold leading-tight">43 FAVORITE FRENCH <br /> TOAST RECIPES</h2>
            </div>
          </div>
        </Card>

        {/* Card 3 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="relative w-full h-100">
            <img
              src={card6}
              alt="Hero"
              className="w-full h-full object-cover shadow-lg brightness-75"
            />
            <div className="absolute bottom-4 left-4">
              <p className="text-white font-bold text-xs tracking-wider mb-1">COLLECTION</p>
              <h2 className="text-white text-2xl font-bold leading-tight">13 POWERHOUSE <br /> SALAD RECIPES</h2>
            </div>
          </div>
        </Card>

      </div>
    </>
  );
}











