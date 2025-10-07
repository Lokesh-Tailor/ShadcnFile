"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import LOGO from "../assets/50862.jpg";
import ThemeToggle from "../layout/mode-toogle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../components/ui/navigation-menu";

const menus = [
  {
    title: "RECIPES",
    items: [
      "Breakfast & Brunch",
      "Lunch",
      "Dinner",
      "Desserts",
      "Drink & Cocktail",
      "Side Dish",
      "Grill & BBQ",
      "Microwave",
      "Quick & Easy",
      "Slow-cooker",
      "Air Fryer",
      "Instant pot",
      "Baking",
    ],
  },
  {
    title: "POPULAR",
    items: [
      "Trending Now",
      "Casseroles",
      "Soups",
      "Chili",
      "Pasta",
      "Bread",
      "Cookies",
      "Salad",
      "Tofu",
      "Copycat",
    ],
  },
  {
    title: "HEALTHY & DIET",
    items: [
      "Low Carb",
      "Keto",
      "Vegan",
      "Vegetarian",
      "Healthy",
      "Gluten-Free",
    ],
  },
  {
    title: "HOLIDAYS",
    items: ["Christmas", "Diwali", "Easter", "Thanksgiving"],
  },
  {
    title: "CUISINE",
    items: [
      "Indian",
      "Italian",
      "Chinese",
      "Mexican",
      "Thai",
      "Korean",
      "French",
      "Japanese",
      "Spanish",
    ],
  },
  { title: "SEASONAL", items: ["Summer", "Winter", "Spring", "Autumn"] },
];

export default function ResponsiveNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-background backdrop-blur-md shadow-md z-50 text-foreground">
      <div className="flex items-center justify-between px-4 py-3 md:py-4 max-w-7xl mx-auto">
        {/* ✅ Logo  */}
        <div className="flex items-center">
          <span className="font-bold text-4xl">Healty-Food</span>
        </div>

        {/* ✅ Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-2">
              {menus.map((menu) => (
                <NavigationMenuItem key={menu.title}>
                  <NavigationMenuTrigger className="bg-transparent  hover:text-yellow-400 transition-colors">
                    {menu.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 w-64 bg-white text-black rounded-lg shadow-md">
                      {menu.items.map((item) => (
                        <li key={item}>
                          <a
                            href="#"
                            className="block p-2 hover:bg-gray-100 rounded"
                          >
                            {item}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
          <div>
            <ThemeToggle />
          </div>
        </nav>

        {/* ✅ Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ✅ Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden bg-foreground border-t border-gray-800 animate-slide-down">
          {menus.map((menu) => (
            <div key={menu.title} className="border-b border-gray-800">
              <details className="group">
                <summary className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-800 text-sm font-medium">
                  <span>{menu.title}</span>
                  <span className="transition-transform duration-200 group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <ul className="bg-gray-800">
                  {menu.items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="block px-6 py-2 hover:bg-gray-700 text-sm text-gray-300"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

// "use client";

// import React, { useState } from "react";
// import { Menu, X } from "lucide-react";
// import LOGO from "../assets/50862.jpg";
// import {
//   NavigationMenu,
//   NavigationMenuContent,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
//   NavigationMenuTrigger,
// } from "../components/ui/navigation-menu";

// const menus = [
//   {
//     title: "RECIPES",
//     items: [
//       "Breakfast & Brunch",
//       "Lunch",
//       "Dinner",
//       "Desserts",
//       "Drink & Cocktail",
//       "Side Dish",
//       "Grill & BBQ",
//       "Microwave",
//       "Quick & Easy",
//       "Slow-cooker",
//       "Air Fryer",
//       "Instant pot",
//       "Baking",
//     ],
//   },
//   {
//     title: "POPULAR",
//     items: [
//       "Trending Now",
//       "Casseroles",
//       "Soups",
//       "Chili",
//       "Pasta",
//       "Bread",
//       "Cookies",
//       "Salad",
//       "Tofu",
//       "Copycat",
//     ],
//   },
//   {
//     title: "HEALTHY & DIET",
//     items: [
//       "Low Carb",
//       "Keto",
//       "Vegan",
//       "Vegetarian",
//       "Healthy",
//       "Gluten-Free",
//     ],
//   },
//   {
//     title: "HOLIDAYS",
//     items: ["Christmas", "Diwali", "Easter", "Thanksgiving"],
//   },
//   {
//     title: "CUISINE",
//     items: [
//       "Indian",
//       "Italian",
//       "Chinese",
//       "Mexican",
//       "Thai",
//       "korean",
//       "French",
//       "Chinese",
//       "Japanese",
//       "Spanish",
//     ],
//   },
//   { title: "SEASONAL", items: ["Summer", "Winter", "Spring", "Autumn"] },
// ];

// export default function ResponsiveNavbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md shadow-md z-50 text-white">
//       <div className="flex items-center justify-between px-4 py-3 md:py-4 max-w-7xl mx-auto">
//         {/* ✅ Logo */}
//         <a href="/" className="flex items-center gap-2">
//           <img
//             src={LOGO}
//             alt="Logo"
//             className="h-10 w-10 rounded-full object-cover"
//           />
//           <span className="font-semibold text-lg tracking-wide">
//             TastyRecipes
//           </span>
//         </a>

//         {/* ✅ Desktop Menu */}
//         <nav className="hidden lg:flex items-center gap-6">
//           <NavigationMenu>
//             <NavigationMenuList className="flex gap-2">
//               {menus.map((menu) => (
//                 <NavigationMenuItem key={menu.title}>
//                   <NavigationMenuTrigger className="bg-transparent text-white hover:text-yellow-400 transition-colors">
//                     {menu.title}
//                   </NavigationMenuTrigger>
//                   <NavigationMenuContent>
//                     <ul className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2 w-64 bg-white text-black rounded-lg shadow-md">
//                       {menu.items.map((item) => (
//                         <li key={item}>
//                           <a
//                             href="#"
//                             className="block p-2 hover:bg-gray-100 rounded"
//                           >
//                             {item}
//                           </a>
//                         </li>
//                       ))}
//                     </ul>
//                   </NavigationMenuContent>
//                 </NavigationMenuItem>
//               ))}
//             </NavigationMenuList>
//           </NavigationMenu>
//         </nav>

//         {/* ✅ Mobile Menu Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="lg:hidden text-white focus:outline-none"
//           aria-label="Toggle menu"
//         >
//           {isOpen ? <X size={28} /> : <Menu size={28} />}
//         </button>
//       </div>

//       {/* ✅ Mobile Dropdown Menu */}
//       {isOpen && (
//         <div className="lg:hidden bg-gray-900 border-t border-gray-800 animate-slide-down">
//           {menus.map((menu) => (
//             <div key={menu.title} className="border-b border-gray-800">
//               <details className="group">
//                 <summary className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-800 text-sm font-medium">
//                   <span>{menu.title}</span>
//                   <span className="transition-transform duration-200 group-open:rotate-180">
//                     ▼
//                   </span>
//                 </summary>
//                 <ul className="bg-gray-800">
//                   {menu.items.map((item) => (
//                     <li key={item}>
//                       <a
//                         href="#"
//                         className="block px-6 py-2 hover:bg-gray-700 text-sm text-gray-300"
//                       >
//                         {item}
//                       </a>
//                     </li>
//                   ))}
//                 </ul>
//               </details>
//             </div>
//           ))}
//         </div>
//       )}
//     </header>
//   );
// }
