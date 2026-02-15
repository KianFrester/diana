import { useState } from "react";
import { useNavigate } from "react-router-dom";
import cuteGif from "../src/assets/Qoobee Sticker by Alissandra.gif";

export default function LoveQuestion() {
  const navigate = useNavigate();
  const [noPosition, setNoPosition] = useState({
    top: "auto",
    left: "auto",
    position: "relative",
  });

  const moveNoButton = () => {
    const buttonWidth = 120;
    const buttonHeight = 50;

    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    setNoPosition({
      position: "fixed",
      left: `${randomX}px`,
      top: `${randomY}px`,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-300 relative overflow-hidden">
      <div className="bg-gray-100 rounded-3xl p-10 w-[350px] text-center shadow-xl">
        <h1 className="text-3xl font-bold text-pink-500 mb-6">
          Hello My Diann Cutie!
        </h1>

        <div className="mb-4 flex justify-center">
          <img src={cuteGif} alt="cute" className="w-32 h-32 object-contain" />
        </div>

        <p className="text-gray-700 mb-6">
          Love mo ba ako? 💖 <br /> -Kian
        </p>

        <div className="flex justify-center gap-6 mt-4">
          <button
            onClick={() => navigate("/yes")}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-2xl transition duration-300"
          >
            Yes
          </button>

          <button
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            style={noPosition}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-2xl transition duration-300"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
