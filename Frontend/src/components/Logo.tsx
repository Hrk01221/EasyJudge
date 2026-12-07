import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link to={"/"} className="flex items-center justify-center w-fit gap-2 lg:gap-4">
      <div className="w-5 h-5 lg:w-7 lg:h-7 cursor-pointer">
        <img
          src="../src/assets/logo.png"
          alt="logo"
          className="object-contain"
        />
      </div>
      <div className="text-lg lg:text-xl font-tektur font-bold tracking-wide">
        <span className="text-logoleft">Easy</span>
        <span className="text-logoright">Judge</span>
      </div>
    </Link>
  );
};

export default Logo;
