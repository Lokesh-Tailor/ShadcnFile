import { Card } from "../components/ui/card";

import img1 from "../assets/dontmissimg1.png";
import img2 from "../assets/dontmissimg2.png";
import img3 from "../assets/dontmissimg3.png";

function DontMiss() {
  const cards = [
    { img: img1, title: "50 MEDITERRANEAN DIET RECIPES YOU'LL..." },
    { img: img2, title: "NACHOS, 20 WAYS" },
    { img: img3, title: "21 ESSENTIAL ITALIAN PASTAS" },
  ];

  return (
    <>
      <h1 className="ml-7 text-3xl mt-5">DON'T MISS</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {cards.map((item, idx) => (
          <Card
            key={idx}
            className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer py-0"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-100 object-cover "
            />

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

            {/* Text Positioned at Bottom-Left */}
            <div className="absolute bottom-4 left-4">
              <p className="text-white text-xs tracking-wider mb-1">
                COLLECTION
              </p>
              <h2 className="text-white text-xl font-bold leading-tight">
                {item.title}
              </h2>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

export default DontMiss;
