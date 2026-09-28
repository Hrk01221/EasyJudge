import Logo from "../../components/Logo";

const LogIn = () => {
  return (
    <div className="flex justify-center items-center min-h-screen text-2xl">
      <div className="h-[60vh] w-1/4 border flex flex-col items-center py-4 justify-between">
          <div className="flex flex-col gap-4 items-center justify-between h-1/4">
            <Logo/>
            <h1 className="font-mono text-center tracking-tight">Welcome back to EasyJudge! <br /> <span className="text-sm text-gray-600">Pick up where you left off.</span></h1>
          </div>
          <form className="flex flex-col justify-evenly items-center gap-8 flex-1 w-full">
           <div className="flex flex-col gap-8 w-full items-center"> <div className="flex flex-col text-sm w-[80%] gap-2">
               <span className="flex">Username <span className="text-sm text-red-400">*</span></span>
               <input placeholder="Your name Ex. HRK" type="text" className="border rounded-lg h-10 focus:ring-3 focus:ring-logoright focus:border-0 px-4"/>
            </div>
            <div className="flex flex-col text-sm w-[80%] gap-2">
               <span className="flex">Password <span className="text-sm text-red-400">*</span></span>
               <input placeholder="* * * * * * * *" type="password" className="border rounded-lg h-10 focus:ring-3 focus:ring-logoright focus:border-0 px-4 placeholder:font-bold"/>
            </div></div>
            <button type="submit" className="border px-16 py-2 bg-logoright font-medium text-white text-sm tracking-wide rounded-lg cursor-pointer">Login</button>
          </form>
      </div>
    </div>
  );
};

export default LogIn;
