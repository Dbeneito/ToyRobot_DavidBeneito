export default function Board({ robot, walls }) {
  const size = 5;
  const rows = [];

  for (let r = size; r >= 1; r--) {
    const cols = [];
    for (let c = 1; c <= size; c++) {
      const isRobot = robot && robot.row === r && robot.col === c;
      const isWall = walls.some(w => w.row === r && w.col === c);

      cols.push(
        <td
          key={`${r}-${c}`}
          className={`
            w-14 h-14 text-center align-middle font-bold text-sm
            border border-white/10
            transition
            ${isRobot ? "bg-lime-400 text-black shadow-[0_0_15px_rgba(163,230,53,0.8)]" : ""}
            ${isWall ? "bg-gray-700 text-gray-300" : "bg-black"}
          `}
        >
          {isRobot ? robot.facing[0] : isWall ? "■" : ""}
        </td>
      );
    }
    rows.push(<tr key={r}>{cols}</tr>);
  }

  return (
    <div className="flex justify-center">
      <table className="border-collapse rounded-xl overflow-hidden">
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}