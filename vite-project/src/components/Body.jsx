import { useState } from "react";
import List from "./List";

const Body = () => {
  const [page, setPage] = useState("intro"); // intro muna

  const lipTintBrands = [];

  return (
    <div
      className="p-8"
      style={{
        backgroundImage: "url('/bgggg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}
    >
      {/* NAV BUTTONS (LALABAS LANG PAG NASA HOME / ABOUT) */}
      {page !== "intro" && (
        <div
          style={{
            minHeight: "2vh",
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          <button
            className="bg-white text-black px-6 py-2 rounded-lg font-serif font-bold text-2xl shadow-lg hover:bg-pink-400 active:scale-90 transition"
            onClick={() => setPage("Products")}
          >
            PRODUCTS
          </button>

          <button
            className="bg-white text-black px-6 py-2 rounded-lg font-serif font-bold text-2xl shadow-lg hover:bg-pink-400 active:scale-95 transition"
            onClick={() => setPage("about")}
          >
            ABOUT
          </button>
        </div>
      )}

      {/* PAGE CONTENT */}
      <div className="flex justify-center items-center">
        {/* INTRO PAGE */}
        {page === "intro" && (
          <div className="bg-white p-50 rounded-xl shadow-xl max-w-x4 text-center">
            <h1 className="text-4xl font-bold font-serif text-pink-500 mb-4">
              H E L L O!!
            </h1>

            <p className="text-black text-lg font-serif mb-6">
              <p className="text-black text-lg font-serif mb-6">
  Explore a curated collection of my favorite liptint brands and shades,
  from soft everyday tints to bold glam colors.
</p>

            </p>

            <button
              onClick={() => setPage("home")}
              className="bg-pink-500 text-white px-8 py-3 rounded-full font-serif font-bold text-xl hover:bg-pink-600 transition"
            >
              Enter Site
            </button>
          </div>
        )}

        {/* HOME PAGE */}
        {page === "home" && <List brands={lipTintBrands} />}

        {/* ABOUT PAGE */}
        {page === "about" && (
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold font-serif text-black mb-4">
              About 
            </h2>

            <p className="text-black text-lg mb-4 font-serif">
              Liptint Explorer is a space for every girl who loves soft, dreamy,
  and glowing looks. Our mission is to inspire confidence, creativity, and
  self-expression—one tint at a time. We created this website as a
  collection of various liptint brands and shades, to help users explore,
  compare, and discover their favorite colors and styles easily.
            </p>

            <p className="text-black text-lg font-serif">
              This website was designed to showcase a curated collection of liptint
  brands and shades. Whether you’re looking for soft everyday tints or
  bold and trendy colors, Liptint Explorer guides you in discovering
  the perfect match for your style.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Body;
