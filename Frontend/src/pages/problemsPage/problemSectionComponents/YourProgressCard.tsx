const attributes = {
  streak: 6,
  easy_count: 123,
  medium_count: 250,
  hard_count: 233,
};
const total = [333, 444, 555];

const YourProgressCard = () => {
  const easy_percent = `${(attributes.easy_count / total[0]) * 100}%`;
  const medium_percent = `${(attributes.medium_count / total[1]) * 100}%`;
  const hard_percent = `${(attributes.hard_count / total[2]) * 100}%`;

  console.log(easy_percent);
  return (
    <div className="border border-gray-300 rounded-lg px-4 py-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className="font-bold">Your Progress</span>
        <span className="text-[12px] text-gray-400">
          {attributes.streak}-day Streak
        </span>
      </div>
      <div className="font-mono">
        <span className="text-3xl font-bold">
          {attributes.easy_count +
            attributes.hard_count +
            attributes.medium_count}
        </span>
        <span className="text-sm text-gray-500">
          / {total[0] + total[1] + total[2]} solved
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center text-sm text-gray-600">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span>Easy</span>
          </div>
          <div className="text-gray-600 text-sm font-mono">
            {attributes.easy_count} / {total[0]}
          </div>
        </div>
        <div className="h-1 rounded-2xl w-full bg-gray-400 relative">
          <div
            className="h-1 bg-green-500 absolute rounded-2xl"
            style={{ width: easy_percent }}
          ></div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center text-sm text-gray-600">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span>Medium</span>
          </div>
          <div className="text-gray-600 text-sm font-mono">
            {attributes.medium_count} / {total[1]}
          </div>
        </div>
        <div className="h-1 rounded-2xl w-full bg-gray-400 relative">
          <div
            className="h-1 bg-orange-500 absolute rounded-2xl"
            style={{ width: medium_percent }}
          ></div>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center text-sm text-gray-600">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span>Hard</span>
          </div>
          <div className="text-gray-600 text-sm font-mono">
            {attributes.hard_count} / {total[2]}
          </div>
        </div>
        <div className="h-1 rounded-2xl w-full bg-gray-400 relative">
          <div
            className="h-1 bg-red-500 absolute rounded-2xl"
            style={{ width: hard_percent }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default YourProgressCard;
