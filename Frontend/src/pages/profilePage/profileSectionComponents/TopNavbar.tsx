interface props {
  active: number;
  setActive: (active: number) => void;
}

const navs = ["Overview", "Submission", "Contests", "Duels"];
const TopNavbar = ({ active, setActive }: props) => {
  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-between text-sm text-gray-800 border-b border-gray-300 pt-2">
        <div className="flex gap-8">
          {navs.map((nav, ind) => {
            return (
              <div
                key={nav}
                onClick={() => setActive(ind)}
                className={`h-8 border-b-2 ${active == ind ? "border-red-500" : "border-white"} transition-all duration-200 ease-out cursor-pointer`}
              >
                {nav}
              </div>
            );
          })}
        </div>
        <div onClick={()=>setActive(4)} className="mt-4 lg:mt-0 h-8 cursor-pointer hover:text-black">Edit profile</div>
      </div>
    </div>
  );
};

export default TopNavbar;
