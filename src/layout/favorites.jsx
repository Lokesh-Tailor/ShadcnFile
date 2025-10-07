import { Card, CardContent } from "../components/ui/card";

import img1 from "../assets/favoritesimg1.png";
import img2 from "../assets/favoritesimg2.png";
import img3 from "../assets/favoritesimg3.png";
import img4 from "../assets/favoritesimg4.png";
import img5 from "../assets/favoritesimg5.png";
import img6 from "../assets/favoritesimg6.png";
import img7 from "../assets/favoritesimg7.png";
import img8 from "../assets/favoritesimg8.png";
import img9 from "../assets/favoritesimg9.png";
import img10 from "../assets/favoritesimg10.png";
import img11 from "../assets/favoritesimg11.png";
import img12 from "../assets/favoritesimg12.png";
import img13 from "../assets/favoritesimg13.png";
import img14 from "../assets/favoritesimg14.png";
import img15 from "../assets/favoritesimg15.png";
import img16 from "../assets/favoritesimg16.png";

const recipes = [
  { img: img1, title: "OVEN-BAKED RIBS" },
  { img: img2, title: "MOZZARELLA STICKS" },
  { img: img3, title: "5 MINUTE VEGAN PANCAKES" },
  { img: img4, title: "SHAKSHUKA" },
  { img: img5, title: "SIMPLE OVEN-BAKED SEA BASS" },
  { img: img6, title: "BEEF & BROCCOLI STIR-FRY" },
  { img: img7, title: "FAJITAS" },
  { img: img8, title: "WHIPPED CREAM FROSTING" },
  { img: img9, title: "RESTAURANT TERIYAKI SAUCE" },
  { img: img10, title: "SKYLINE CHILLI" },
  { img: img11, title: "BANANA NUT BREAD" },
  { img: img12, title: "AWARD WINNING CHILI" },
  { img: img13, title: "THE BEST BELGAIN WAFFLES" },
  { img: img14, title: "BROILED STEAK" },
  { img: img15, title: "OVEN CRISP CHICKEN WINGS " },
  { img: img16, title: "BROCCOLI AND GARLIC PASTA" },
];

export default function RecipeGrid() {
  return (
<>
<div className="ml-7 text-3xl mt-5">FAN FAVORITES</div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 sm:p-6 ">
      {recipes.map((item, index) => (
        <Card
          key={index}
          className="overflow-hidden border hover:shadow-md transition-shadow cursor-pointer py-0 m-1"
          //   flex flex-col items-center shadow-none border-none bg-transparent
        >
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-50 object-cover"
          />
          <CardContent>
            <div className="mb-2">
              <p className="text-xl ml-2  ">{item.title}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
    </>
  );
}
