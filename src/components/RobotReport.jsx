export default function RobotReport({ report }) {
  return (
    <div className="text-sm font-mono text-lime-400 min-h-[24px]">
      {report ? `Reporte → ${report}` : "Sin reporte todavía"}
    </div>
  );
}
