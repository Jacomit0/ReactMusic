import React, { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";

const Waveform = ({ audioUrl }) => {
  const containerRef = useRef(null);
  const wavesurferRef = useRef(null);

  useEffect(() => {
    if (!audioUrl || !containerRef.current) return;

    if (wavesurferRef.current) {
      try {
        wavesurferRef.current.destroy();
      } catch (e) {
        console.warn("⚠️ Error limpiando instancia previa:", e);
      }
    }

    // Crear una nueva instancia
    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#a0a0a0",
      progressColor: "#032a80",
      cursorColor: "#032a80",
      barWidth: 2,
      height: 60,
      responsive: true,
      normalize: true,
      backend: "MediaElement", 
    });

    ws.load(audioUrl);
    wavesurferRef.current = ws;

    return () => {
      if (wavesurferRef.current) {
        try {
          wavesurferRef.current.unAll(); 
          wavesurferRef.current.destroy();
        } catch (err) {
          console.warn("⚠️ Limpieza WaveSurfer interrumpida:", err);
        }
        wavesurferRef.current = null;
      }
    };
  }, [audioUrl]);

  const handlePlayPause = () => {
    if (wavesurferRef.current) {
      wavesurferRef.current.playPause();
    }
  };

  return (
    <div>
      <div ref={containerRef}></div>
      <button
        onClick={handlePlayPause}
        className="bg-blue-600 text-white px-2 py-1 rounded mt-2"
      >
        ▶️ / ⏸
      </button>
    </div>
  );
};

export default Waveform;
