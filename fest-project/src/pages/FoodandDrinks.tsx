import { useEffect } from "react"

import img1 from "../assets/food/cicken.jpg"
import img2 from "../assets/food/bakso.png"
import img3 from "../assets/food/matcha.jpeg"
import img4 from "../assets/food/crepes.jpg"
import img5 from "../assets/food/cumi.jpg"
import img6 from "../assets/food/teokbokki.jpg"
import img7 from "../assets/food/tomyam.jpeg"
import img8 from "../assets/food/boba.webp"
import img9 from "../assets/food/thai.jpg"
import img10 from "../assets/food/canai.jpg"
import img11 from "../assets/food/corn.jpg"
import img12 from "../assets/food/milk.jpeg"
import img13 from "../assets/food/dimsum.jpg"
import img14 from "../assets/food/churros.jpg"
import img15 from "../assets/food/pancake.jpg"
import img16 from "../assets/food/coffe.jpeg"

interface Item {
  id: number
  name: string
  image: string
  description?: string
}

const foodAndDrinks: Item[] = [

  {
    id: 1,
    name: "Chicken Steak",
    image: img1,
    description: "Daging ayam dengan rasa bintang 5."
  },
  {
    id: 2,
    name: "Bakso",
    image: img2,
    description: "Bakso kenyal kuah gurih dengan sambal pedas."
  },
  {
    id: 3,
    name: "Es Krim Matcha",
    image: img3,
    description: "Es krim matcha yang lembut dan menyegarkan."
  },
  {
    id: 4,
    name: "Crepes",
    image: img4,
    description: "Pancake tipis isi cokelat, keju atau buah."
  },
  {
    id: 5,
    name: "Cumi Bakar Asam Manis",
    image: img5,
    description: "Cumi bakar dengan saus asam manis pedas."
  },
  {
    id: 6,
    name: "Tteobokki",
    image: img6,
    description: "Kue beras Korea pedas manis."
  },
  {
    id: 7,
    name: "Tomyam Sukiyaki",
    image: img7,
    description: "Kuah panas pedas asam ala Thailand."
  },
  {
    id: 8,
    name: "Boba Tea",
    image: img8,
    description: "Teh susu dengan bola tapioka kenyal."
  },
  {
    id: 9,
    name: "Es Krim Thailand",

    image: img9,
    description: "Gulungan es krim dengan topping buah segar."
  },
  {
    id: 10,
    name: "Roti Canai",
    image: img10,
    description: "Roti pipih khas India disajikan dengan kari."
  },
  {
    id: 11,
    name: "Corn Dog",
    image: img11,
    description: "Sosis berbalut tepung goreng renyah."
  },
  {
    id: 12,
    name: "Sticky Milk",
    image: img12,
    description: "Dessert susu manis dengan mochi lembut."
  },
  {
    id: 13,
    name: "Dimsum Mentai",
    image: img13,
    description: "Dimsum kukus disiram saus mentai creamy."
  },
  {
    id: 14,
    name: "Churros",
    image: img14,
    description: "Camilan goreng dengan gula kayu manis & coklat."
  },
  {
    id: 15,
    name: "Souffle Pancake",
    image: img15,
    description: "Pancake lembut setebal awan dengan topping."
  },
  {
    id: 16,
    name: "Coffee",
    image: img16,
    description: "Kopi hitam atau latte hangat untuk malam hari."
  },
]

export default function FoodAndDrinks() {
  useEffect(() => {
    window.scrollTo(0, 0); // Scroll ke atas saat komponen dimuat
  }, []);

  return (
    <div
      className="w-full bg-[#2f95d2] py-12">
      <section className="px-6 md:px-12 max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-white drop-shadow">
          Food & Drinks
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {foodAndDrinks.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 relative group"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                {item.description && (
                  <p className="text-gray-600 mt-1 text-sm">{item.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
