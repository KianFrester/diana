import { useEffect, useRef, useState } from "react";
import cuteGif2 from "../src/assets/Qoobee Sticker by Inlove.gif";
import loveVideo from "../src/video/lv_7256694716505378049_20260212172752.mp4"; // change filename if needed

export default function SuccessPage() {
  const videoRef = useRef(null);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeIn(true), 100);

    const video = videoRef.current;
    if (!video) return () => clearTimeout(timer);

    // Try autoplay WITH sound first
    video.muted = false;
    video.volume = 1;

    video.play().catch(() => {
      // If blocked by browser, fallback to muted autoplay
      video.muted = true;
      video.play().catch(() => {});
    });

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-pink-200 px-4 py-6">
      <div className="bg-white w-full max-w-md sm:max-w-2xl p-6 sm:p-10 rounded-3xl shadow-xl text-center">

        <h1 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-4">
          YIEEEEEE 💕🥰
        </h1>

        {/* ✅ Fully Visible Responsive Video */}
        <div
          className={[
            "w-full mb-6 bg-black rounded-2xl overflow-hidden",
            "transition-opacity duration-1000 ease-in-out",
            fadeIn ? "opacity-100" : "opacity-0",
          ].join(" ")}
        >
          <video
            ref={videoRef}
            src={loveVideo}
            autoPlay
            playsInline
            loop
            className="
              w-full
              object-contain
              max-h-[75vh] 
              sm:max-h-[500px]
            "
          />
        </div>

        {/* GIF */}
        <div className="mb-4 flex justify-center">
          <img
            src={cuteGif2}
            alt="cute"
            className="w-24 h-24 sm:w-32 sm:h-32 object-contain"
          />
        </div>

        <p className="text-base sm:text-lg text-gray-700">
          Wala ng bawian yan ah hahahaha 😆💖
        </p>

      </div>
    </div>
  );
}
