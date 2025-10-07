import { Card } from "../components/ui/card";

// ✅ Import images properly
import comfort from "../assets/comfort.png";
import international from "../assets/international.png";
import breakfast from "../assets/breckfast.png";
import community from "../assets/community.png";
import quick_easy from "../assets/quick&easy.png"; // You may want to rename this file without & symbol
import copycat from "../assets/copycat.png";

const exploreItems = [
  { img: comfort, label: "Comfort Food Classics" },
  { img: international, label: "International Eats" },
  { img: breakfast, label: "Breakfast & Brunch" },
  { img: community, label: "Community Picks" },
  { img: quick_easy, label: "Quick & Easy" },
  { img: copycat, label: "Copycat Recipes" },
];

export default function ExploreMore() {
  return (
    <section className="w-full py-2">
      <h2 className="text-3xl  mb-6 ml-7 mt-5">EXPLORE MORE</h2>

      <div className="flex flex-wrap justify-center gap-18">
        {exploreItems.map((item, index) => (
          <Card
            key={index}
            className="flex flex-col items-center shadow-none border-none bg-transparent"
          >
            <img
              src={item.img}
              alt={item.label}
              className="w-32 h-32 rounded-full object-cover shadow-md hover:scale-105 transition-transform"
            />
            <p className="text-sm font-medium text-gray-700 mt-3 text-center uppercase">
              {item.label}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
