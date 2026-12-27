import { Avatar } from "./ui";
import { formatNumber, userLabel } from "@/lib/format";
import type { WealthRankRow } from "@/lib/types";

export function RankRow({ row, me }: { row: WealthRankRow; me?: boolean }) {
  return (
    <div className={`lr${me ? " me" : ""}`}>
      <span className="rk sc-num">{row.rank}</span>
      <Avatar name={userLabel(row)} url={row.avatarUrl} size={36} />
      <span className="nm">
        <a href={`/-/users/${encodeURIComponent(row.name)}`}>{userLabel(row)}</a>
      </span>
      <span className="sc sc-num">{formatNumber(row.coins)}</span>
    </div>
  );
}
