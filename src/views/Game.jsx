import { useState } from "react";
import Board from "../components/Board";
import CommandInput from "../components/CommandInput";
import RobotReport from "../components/RobotReport";

const DIRECTIONS = ["NORTH", "EAST", "SOUTH", "WEST"];

export default function Game() {
  const [robot, setRobot] = useState(null);
  const [walls, setWalls] = useState([]);
  const [report, setReport] = useState("");

  const handleCommand = (command) => {
    const parts = command.trim().split(" ");
    const action = parts[0];
    const args = parts[1] ? parts[1].split(",") : [];

    switch (action) {
      case "PLACE_ROBOT": {
        const [row, col, facing] = args;
        const r = parseInt(row);
        const c = parseInt(col);
        if (r >= 1 && r <= 5 && c >= 1 && c <= 5 && DIRECTIONS.includes(facing)) {
          setRobot({ row: r, col: c, facing });
        }
        break;
      }

      case "PLACE_WALL": {
        const [wRow, wCol] = args.map(Number);
        if (
          wRow >= 1 && wRow <= 5 &&
          wCol >= 1 && wCol <= 5 &&
          (!robot || robot.row !== wRow || robot.col !== wCol) &&
          !walls.some(w => w.row === wRow && w.col === wCol)
        ) {
          setWalls([...walls, { row: wRow, col: wCol }]);
        }
        break;
      }

      case "MOVE":
        if (!robot) return;
        let { row, col, facing } = robot;
        let newRow = row;
        let newCol = col;

        if (facing === "NORTH") newRow = row === 5 ? 1 : row + 1;
        if (facing === "SOUTH") newRow = row === 1 ? 5 : row - 1;
        if (facing === "EAST") newCol = col === 5 ? 1 : col + 1;
        if (facing === "WEST") newCol = col === 1 ? 5 : col - 1;

        if (!walls.some(w => w.row === newRow && w.col === newCol)) {
          setRobot({ row: newRow, col: newCol, facing });
        }
        break;

      case "LEFT":
        if (robot) {
          setRobot({
            ...robot,
            facing: DIRECTIONS[(DIRECTIONS.indexOf(robot.facing) + 3) % 4]
          });
        }
        break;

      case "RIGHT":
        if (robot) {
          setRobot({
            ...robot,
            facing: DIRECTIONS[(DIRECTIONS.indexOf(robot.facing) + 1) % 4]
          });
        }
        break;

      case "REPORT":
        if (robot) {
          setReport(`${robot.row},${robot.col},${robot.facing}`);
        }
        break;
    }
  };

  return (
    <main className="min-h-screen bg-[#0B0F0E] text-white px-8 py-10">
      <section className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <header className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">
            Robot <span className="text-lime-400">Control Panel</span>
          </h1>

          <div className="text-sm text-gray-400">
            Estado:{" "}
            <span className={robot ? "text-lime-400" : "text-red-400"}>
              {robot ? "Activo" : "Sin colocar"}
            </span>
          </div>
        </header>

        {/* Main layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Board */}
          <div className="md:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <h2 className="text-xl font-semibold mb-4">Tablero</h2>
            <Board robot={robot} walls={walls} />
          </div>

          {/* Control panel */}
          <aside className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md space-y-6">
            <h2 className="text-xl font-semibold">Consola</h2>

            <CommandInput onCommand={handleCommand} />
            <RobotReport report={report} />

            <div className="text-xs text-gray-400 leading-relaxed">
              Comandos válidos:
              <ul className="list-disc list-inside mt-2">
                <li>PLACE_ROBOT X,Y,DIRECTION</li>
                <li>PLACE_WALL X,Y</li>
                <li>MOVE</li>
                <li>LEFT / RIGHT</li>
                <li>REPORT</li>
              </ul>
            </div>
          </aside>

        </div>
      </section>
    </main>
  );
}