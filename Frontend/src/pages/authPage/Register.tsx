import { Link } from "react-router-dom";
import Logo from "../../components/Logo";

const Register = () => {
  return (
    <div className="flex justify-center items-center min-h-screen text-2xl">
      <div className="h-[80vh] lg:h-[60vh] w-full lg:w-[25%] lg:border flex flex-col items-center py-4 lg:shadow-xl relative">
        <div className="flex flex-col gap-4 items-center justify-between h-1/4">
          <Logo />
          <h1 className="font-mono text-center tracking-tight text-xl lg:text-2xl">
            Welcome back to EasyJudge! <br />{" "}
            <Link to={"/sign-in"} className="text-sm text-gray-600">
              Already have an account?{" "}
              <span className="text-blue-500 font-bold cursor-pointer">
                SignIn
              </span>
            </Link>
          </h1>
        </div>
        <form className="flex flex-col justify-center items-center gap-8 flex-1 w-full">
          <div className="flex flex-col gap-4 w-full items-center">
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
              <input
                placeholder="* * * * * * * *"
                type="password"
                className="h-10 rounded-lg border px-4 outline-none focus:border-purple-400 placeholder:font-bold placeholder:align-middle"
              />
            </div>
            <div className="flex flex-col text-sm w-[80%] gap-2">
              <span className="flex">
                Confirm Password <span className="text-sm text-red-400">*</span>
              </span>
              <input
                placeholder="* * * * * * * *"
                type="password"
                className="h-10 rounded-lg border px-4 outline-none focus:border-purple-400 placeholder:font-bold placeholder:align-middle"
              />
            </div>
          </div>
          <div className="border px-16 py-2 bg-logoright font-medium text-white text-sm tracking-wide rounded-lg cursor-pointer">
            Register
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
