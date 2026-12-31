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

// import { Link } from "react-router-dom";

// type Props = { variant?: "light" | "dark" };

// const SantaHat = () => (
//   <svg
//     viewBox="0 0 32 28"
//     aria-hidden="true"
//     className="absolute -top-2.5 -left-1.5 w-6 h-auto lg:-top-3.5 lg:-left-2 lg:w-7 -rotate-12 pointer-events-none"
//   >
//     {/* red cap with the tip flopping to the right */}
//     <path
//       d="M4 22C6 10 12 3 19 3c6 0 10 5 11 13l-5 1c-1-4-2-5-4-5l3 10z"
//       fill="#DC2626"
//     />
//     {/* white brim */}
//     <rect x="1" y="20" width="26" height="7" rx="3.5" fill="#fff" stroke="#D1D5DB" />
//     {/* pom-pom */}
//     <circle cx="27.5" cy="18" r="4" fill="#fff" stroke="#D1D5DB" />
//   </svg>
// );

// const Logo = ({ variant = "light" }: Props) => {
//   const dark = variant === "dark";

//   return (
//     <Link to="/" className="flex items-center justify-center w-fit gap-2 lg:gap-4">
//       <div className="w-5 h-5 lg:w-7 lg:h-7">
//         <img
//           src="/logo.png"
//           alt="EasyJudge logo"
//           className={`w-full h-full object-contain ${
//             dark ? "drop-shadow-[0_0_6px_rgba(134,165,233,0.45)]" : ""
//           }`}
//         />
//       </div>
//       <div className="text-lg lg:text-xl font-tektur font-bold tracking-wide">
//         <span className={dark ? "text-[#E6EDF3]" : "text-logoleft"}>Easy</span>
//         <span className="relative inline-block text-logoright">
//           Judge
//           <SantaHat />
//         </span>
//       </div>
//     </Link>
//   );
// };

// export default Logo;