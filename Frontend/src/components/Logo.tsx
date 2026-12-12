import { Link } from "react-router-dom";

type Props = { variant?: "light" | "dark" };

const Logo = ({ variant = "light" }: Props) => {
  const dark = variant === "dark";

  return (
    <Link to="/" className="flex items-center justify-center w-fit gap-2 lg:gap-4">
      <div className="w-5 h-5 lg:w-7 lg:h-7">
        <img
          src="/logo.png"
          alt="EasyJudge logo"
          className={`w-full h-full object-contain ${
            dark ? "drop-shadow-[0_0_6px_rgba(134,165,233,0.45)]" : ""
          }`}
        />
      </div>
      <div className="text-lg lg:text-xl font-tektur font-bold tracking-wide">
        <span className={dark ? "text-[#E6EDF3]" : "text-logoleft"}>Easy</span>
        <span className={dark ? "text-logoright" : "text-logoright"}>Judge</span>
      </div>
    </Link>
  );
};

export default Logo;