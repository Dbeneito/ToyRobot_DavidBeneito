import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0B0F0E] text-white flex items-center justify-center px-6">
      <div className="max-w-3xl text-center space-y-6">

        <p className="text-lime-400 uppercase tracking-widest text-sm">
          Keep your robot safe
        </p>

        <h1 className="text-5xl font-extrabold leading-tight">
          Toy Robot <span className="text-lime-400">Simulation</span>
        </h1>

        <p className="text-gray-400">
          Coloca un robot en un tablero 5x5, muévelo, gíralo y crea obstáculos
          usando comandos. Estilo retro, mente lógica.
        </p>

        <Link to="/game">
          <button className="
            mt-6 px-8 py-3 rounded-full 
            bg-lime-400 text-black font-semibold
            hover:bg-lime-300 transition
            shadow-[0_0_25px_rgba(163,230,53,0.6)]
          ">
            Jugar ahora →
          </button>
        </Link>

      </div>
    </div>
  );
}
