import { Card, CardContent, CardFooter } from "../components/ui/card";
import logo1 from "../assets/cardlogo1.png";
import logo2 from "../assets/cardlogo2.png";
import card1 from "../assets/cardimage1.png";
import card2 from "../assets/cardimage2.png";



export default function ReviewCard() {
  return (
    <>
    <div>
      <h1 className="ml-7 text-3xl mt-5">FRESH FROM OUR COMMUNITY</h1>
    </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 sm:p-6">
        {/* Card 1 */}
        <Card className="flex flex-col shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg">
          <CardContent className="flex items-center gap-3 p-4">
            <img
              src={logo1}
              alt="User profile avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <p className="text-sm text-gray-700 leading-tight">
              <span className="font-semibold">sadieretriever</span> reviewed
              <br />
              <span className="text-blue-600 font-medium">
                Copycat Wendy’s Dave’s Single
              </span>
            </p>
          </CardContent>
          <img
            src={card1}
            alt="Copycat Wendy’s Dave’s Single burger"
            className="w-full h-48 object-cover"
          />
          <CardContent className="p-4">
            <div
              className="flex text-red-500 text-lg mb-2"
              role="img"
              aria-label="5 star rating"
            >
              ★★★★★
            </div>
            <p className="text-sm text-gray-700 line-clamp-3">
              I didn’t have hamburger buns, but regardless it tasted really
              good. I had to...
            </p>
          </CardContent>
          <CardFooter className="text-sm text-gray-600 p-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <p>2 hours ago</p>
              <button className="text-blue-500 text-xs font-semibold hover:underline">
                Reply
              </button>
            </div>
          </CardFooter>
        </Card>

        {/* Card 2 */}
        <Card className="flex flex-col shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg">
          <CardContent className="flex items-center gap-3 p-4">
            <img
              src={logo2}
              alt="User profile avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <p className="text-sm text-gray-700 leading-tight">
              <span className="font-semibold">sadieretriever</span> reviewed
              <br />
              <span className="text-blue-600 font-medium">
                Copycat Wendy’s Dave’s Single
              </span>
            </p>
          </CardContent>

          {/* Placeholder image if no image is provided */}
          <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
           <p className="w-full h-48 object-cover text-center p-6 mt-2">
          
            I use one if the “chimney” type charcoal lighters. Brickettes in tube, newspaper underneath. Use 25 brickettes, 10-11 under Dutch oven and remainder on top. This will yield 350F for about 1 hour.
           </p>
          
          </div>
          <CardContent className="p-4">
            <div
              className="flex text-red-500 text-lg mb-2"
              role="img"
              aria-label="5 star rating"
            >
              ★★★★★
            </div>
            <p className="text-sm text-gray-700 line-clamp-3">
              I didn’t have hamburger buns, but regardless it tasted really
              good. I had to...
            </p>
          </CardContent>
          <CardFooter className="text-sm text-gray-600 p-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <p>2 hours ago</p>
              <button className="text-blue-500 text-xs font-semibold hover:underline">
                Reply
              </button>
            </div>
          </CardFooter>
        </Card>

        {/* Card 3 */}
        <Card className="flex flex-col shadow-md rounded-lg overflow-hidden border transition-shadow hover:shadow-lg">
          <CardContent className="flex items-center gap-3 p-4">
            <img
              src={logo2}
              alt="User profile avatar"
              className="w-10 h-10 rounded-full object-cover"
            />
            <p className="text-sm text-gray-700 leading-tight">
              <span className="font-semibold">sadieretriever</span> reviewed
              <br />
              <span className="text-blue-600 font-medium">
                Copycat Wendy’s Dave’s Single
              </span>
            </p>
          </CardContent>
          <img
            src={card2}
            alt="Copycat Wendy’s Dave’s Single burger"
            className="w-full h-48 object-cover"
          />
          <CardContent className="p-4">
            <div
              className="flex text-red-500 text-lg mb-2"
              role="img"
              aria-label="5 star rating"
            >
              ★★★★★
            </div>
            <p className="text-sm text-gray-700 line-clamp-3">
              I didn’t have hamburger buns, but regardless it tasted really
              good. I had to...
            </p>
          </CardContent>
          <CardFooter className="text-sm text-gray-600 p-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <p>2 hours ago</p>
              <button className="text-blue-500 text-xs font-semibold hover:underline">
                Reply
              </button>
            </div>
          </CardFooter>
        </Card>
      </div>

    
    </>
  );
}
