import { Card, CardContent } from "../components/ui/card";
import Item from "../assets/itemlayoutimg.png";

export default function itemlayout() {
  return (
      <div className="grid grid-cols-1 md:grid-cols-1 gap-6 p-6 ">

    <Card className="flex flex-col md:flex-row overflow-hidden rounded-xl shadow-lg group cursor-pointer py-0 ">
      {/* Left Image */}
      <div className="w-full md:w-2/3">
        <img src={Item} alt="Recipe" className="w-full h-full object-cover" />
      </div>

      {/* Right Text Content */}
      <CardContent className="w-full md:w-1/3 p-6 flex flex-col justify-center">
        <p className="text-xs text-gray-500 font-semibold tracking-wider mb-2 ">
          COLLECTION
        </p>
        <h2 className="text-2xl font-bold mb-3">
          32 BEST MAC & CHEESE RECIPES
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Cheesy and oh so satisfying, mac and cheese can do no wrong. Transport
          yourself back to childhood with one of these classic or kicked-up
          options.
        </p>
      </CardContent>
    </Card>
    </div>
  );
}
