const Header = ({ name }) => {
  return (
    <div className="relative mx-6 mt-6">
      {/* Background Gradient + Shadow */}
      <h1 className="
        bg-gradient-to-r from-pink-500 via-pink-400 to-pink-300
        text-4xl font-bold rounded-3xl 
        py-6 px-8
        font-serif
        text-black
        shadow-2xl
        border border-pink-200
        hover:scale-105 transition-transform duration-300
      ">
        {name}
      </h1>

      {/* Optional subtle glow effect */}
      <div className="absolute -inset-1 rounded-3xl bg-pink-300 opacity-30 blur-2xl"></div>
    </div>
  );
};

export default Header;
