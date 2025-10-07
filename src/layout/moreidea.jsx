import { Card, CardContent, CardFooter } from "../components/ui/card";

import card4 from "../assets/cardimage4.png";
import card5 from "../assets/cardimage5.png";
import card6 from "../assets/cardimage6.png";

function moreidea() {
  return (
    <>
      <div>
        <h1 className="ml-7 text-3xl mt-5">MORE IDEAS</h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-6">
        {/* Card 1 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className=" w-full h-64">
            <img
              src={card4}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-3">
            <p className="text-xl ml-2">CHICKEN TIKKA <br/> MASALA</p>
          </div>
        </Card>

        {/* Card 2 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="w-full h-64">
            <img
              src={card5}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-3">
            <p className="text-xl ml-2">VEGAN BACON</p>
          </div>
        </Card>

        {/* Card 3 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className=" w-full h-64">
            <img
              src={card6}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-3">
            <p className="text-xl ml-2">
              COPYCAT MCDONALS'S
              <br />
              BIG MAC SAUCE
            </p>
          </div>
        </Card>

        {/* Card 4 */}
        <Card className="relative shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg py-0">
          <div className="w-full h-64">
            <img
              src={card6}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-3">
            <p className="text-xl ml-2">
              CROCK-POT BEEF <br />
              ROAST
            </p>
          </div>
        </Card>
      </div>
    </>
  );
}

export default moreidea;
