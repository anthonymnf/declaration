import { useEffect, useRef } from "react";

export function useAmbientMusic(playing: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Cria o áudio apenas uma vez
    if (!audioRef.current) {
      audioRef.current = new Audio("/assets/audio/perfect.mp3");

      // Configurações da música
      audioRef.current.loop = true;
      audioRef.current.volume = 0.35;
    }

    const audio = audioRef.current;

    // Tocar ou pausar música
    if (playing) {
      audio
        .play()
        .then(() => {
          console.log("Música iniciada com sucesso");
        })
        .catch((error) => {
          console.error("Erro ao reproduzir música:", error);
        });
    } else {
      audio.pause();
    }

    // Cleanup
    return () => {
      audio.pause();
    };
  }, [playing]);
}
