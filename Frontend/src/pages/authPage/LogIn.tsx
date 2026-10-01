import { Link } from "react-router-dom";
import Logo from "../../components/Logo";
import { PiEyeLight,PiEyeSlash } from "react-icons/pi";
import { useState } from "react";
const LogIn = () => {
  const [showPassword , SetShowPassword] = useState(false);
  return (
    <div className="flex justify-center items-center min-h-screen text-2xl">
      <div className="h-[80vh] lg:h-[60vh] w-full lg:w-[25%] lg:border flex flex-col items-center py-4 lg:shadow-xl relative">
        <div className="flex flex-col gap-4 items-center justify-between h-1/4">
          <Logo />
          <h1 className="font-mono text-center tracking-tight text-xl lg:text-2xl">
            Welcome back to EasyJudge! <br />{" "}
            <Link to={"/sign-up"} className="text-sm text-gray-600">
              Don't have an account?{" "}
              <span className="text-blue-500 font-bold cursor-pointer">
                SignUp
              </span>
            </Link>
          </h1>
        </div>
        <form className="flex flex-col justify-center items-center gap-8 flex-1 w-full">
          <div className="flex flex-col gap-8 w-full items-center">
            {" "}
            <div className="flex flex-col text-sm w-[80%] gap-2">
              <span className="flex">
                Username <span className="text-sm text-red-400">*</span>
              </span>
              <input
                placeholder="Your name ex. HRK"
                type="text"
                className="h-10 rounded-lg border px-4 outline-none focus:border-purple-400"
              />
            </div>
            <div className="flex flex-col text-sm w-[80%] gap-2">
              <span className="flex">
                Password <span className="text-sm text-red-400">*</span>
              </span>
              <div className="relative">
                <input
                  placeholder="* * * * * * * *"
                  type={showPassword ? "text" : "password"}
                  className="h-10 w-full rounded-lg border px-4 pr-10 outline-none focus:border-purple-400 placeholder:font-bold"
                />
                {showPassword && <PiEyeLight onClick={()=>SetShowPassword((e)=>e = !e)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-lg text-gray-500" />}
                {!showPassword && <PiEyeSlash onClick={()=>SetShowPassword((e)=>e = !e)} className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-lg text-gray-500" />}
              </div>
            </div>
          </div>
          <div className="text-sm flex justify-start w-[80%] text-gray-500 tracking-wide cursor-pointer">
            Forgot Password?
          </div>
          <div className="border px-16 py-2 bg-logoright font-medium text-white text-sm tracking-wide rounded-lg cursor-pointer">
            Login
          </div>
        </form>
      </div>
    </div>
  );
};

export default LogIn;
