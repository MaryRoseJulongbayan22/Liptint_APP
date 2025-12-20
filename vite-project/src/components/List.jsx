import { useState } from "react";

function List() {
  const [brands, setBrands] = useState([
    {
      name: "J.M.C.Y",
      shades: [
        {
          color: "#d89090ff",
          image: "/images/shade1.png",
        },
        {
          color: "#a53a3aff",
          image: "/images/mn02.png",
        },
        {
          color: "#aa480cff",
          image: "/images/mn03.png",
        },
        {
          color: "#b46969ff",
          image: "/images/mn04.png",
        },
        {
          color: "#b63a3aff",
          image: "/images/mn05.png",
        },
      ],
    },
    {
      name: "KIMUSE",
      shades: [
        { color: "#c35e5eff", image: "/images/kim011.png" },
        { color: "#cf734eff", image: "/images/kim022.jpg" },
        { color: "#be0741ff", image: "/images/kim03.jpeg" },
        { color: "#c66f3dff", image: "/images/kim04.jpg" },
        { color: "#8b310dff", image: "/images/kim05.png" },
      ],
    },
    {
      name: "CARELINES",
      shades: [
        { color: "#863808ff", image: "/images/c1.jpg" },
        { color: "#9a3d0fff", image: "/images/c2.jpg" },
        { color: "#7b044eff", image: "/images/c3.jpg" },
        { color: "#591e00ff", image: "/images/c4.jpg" },
        { color: "#cb1f78ff", image: "/images/c5.jpg" },
      ],
    },
    {
      name: "O.TWO.O",
      shades: [
        { color: "#995c35ff", image: "/images/ot2.jpg" },
        { color: "#91451fff", image: "/images/ot3.png" },
        { color: "#72350cff", image: "/images/ot4.jpg" },
        { color: "#9d130eff", image: "/images/ot5.jpg" },
      ],
    },
    {
      name: "MAYBELLINE",
      shades: [
        { color: "#cd7c93ff", image: "/images/mb1.jpg" },
        { color: "#e66a2cff", image: "/images/mbpp.jpg" },
        { color: "#de6262ff", image: "/images/mb3.png" },
        { color: "#c35459ff", image: "/images/mb4.jpg" },
        { color: "#97434eff", image: "/images/mb5.jpg" },
      ],
    },
  ]);

  const [activeBrand, setActiveBrand] = useState(0);
  const [activeShade, setActiveShade] = useState({ 0: 0 });

  const currentBrand = brands[activeBrand];
  const currentShade =
    currentBrand.shades[activeShade[activeBrand] || 0];

  const addBrand = () => {
    const newIndex = brands.length;

    setBrands([
      ...brands,
      {
        name: `NEW BRAND ${newIndex + 1}`,
        shades: [
          {
            color: "#f3b4c4",
            image: "/images/default.png",
          },
        ],
      },
    ]);

    setActiveBrand(newIndex);
    setActiveShade({ ...activeShade, [newIndex]: 0 });
  };

  const addShade = () => {
    const updatedBrands = brands.map((b, i) => {
      if (i !== activeBrand) return b;

      return {
        ...b,
        shades: [
          ...b.shades,
          {
            color: "#f5a3b7",
            image: "/images/default.png",
          },
        ],
      };
    });

    setBrands(updatedBrands);
    setActiveShade({
      ...activeShade,
      [activeBrand]: currentBrand.shades.length,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      
      <div className="flex flex-wrap gap-4 justify-center mb-8">
        {brands.map((brand, index) => (
          <button
            key={index}
            onClick={() => setActiveBrand(index)}
            className={`px-5 py-2 rounded-full border font-semibold transition ${
              index === activeBrand
                ? "bg-pink-300 text-white border-white"
                : "bg-white hover:bg-pink-50"
            }`}
          >
            {brand.name}
          </button>
        ))}

        <button
          onClick={addBrand}
          className="w-12 h-12 rounded-full border-2 border-dashed border-white text-white text-2xl hover:bg-pink-100"
        >
          +
        </button>
      </div>

      
      <div className="flex flex-col lg:flex-row gap-10">
        
        <div className="flex justify-center">
          <div className="bg-white p-4 rounded-2xl shadow-lg h-96 w-96 flex items-center justify-center">
            <div
              className="w-64 h-64 bg-cover bg-center rounded-xl"
              style={{ backgroundImage: `url(${currentShade.image})` }}
            />
          </div>
        </div>

        
        <div className="flex-1">
          <h3 className="text-5xl font-bold text-white mb-6">
            {currentBrand.name}
          </h3>

          <div>
            <h4 className="font-semibold mb-2">Shades</h4>
            <div className="flex gap-3 flex-wrap items-center">
              {currentBrand.shades.map((shade, i) => (
                <button
                  key={i}
                  onClick={() =>
                    setActiveShade({ ...activeShade, [activeBrand]: i })
                  }
                  className={`w-12 h-12 rounded-xl border-2 transition ${
                    (activeShade[activeBrand] || 0) === i
                      ? "border-pink-500 scale-110"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: shade.color }}
                />
              ))}

              <button
                onClick={addShade}
                className="w-12 h-12 rounded-xl border-2 border-dashed border-white text-white text-xl hover:bg-pink-100"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default List;
