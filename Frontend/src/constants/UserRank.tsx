
import { getRank, type RankName } from "./ranks";

interface Props {
  username: string;
  rank: RankName;
}

const UserRank = ({ username, rank }: Props) => {
  const rankInfo = getRank(rank);

  return (
    <div className="flex items-center gap-3">
      <span className="font-medium">{username}</span>

      <div
        className="flex items-center gap-2 border px-2.5 py-1 rounded-md"
        style={{
          borderColor: rankInfo.color + "50",
          backgroundColor: rankInfo.bg,
        }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: rankInfo.color }}
        />

        <span
          className="text-xs font-bold"
          style={{ color: rankInfo.color }}
        >
          {rankInfo.name}
        </span>
      </div>
    </div>
  );
};

export default UserRank;
