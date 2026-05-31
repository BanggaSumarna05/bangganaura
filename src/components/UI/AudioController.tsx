import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react';
import audioFile from '../../../Pamungkas - Berapa Kali Kita Akan Saling Memaafkan (Official Audio) (320).mp3';

export default function AudioController() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [audioError, setAudioError] = useState(false);

  // High-quality romantic soft acoustic lo-fi track
  const audioUrl = audioFile;

  useEffect(() => {
    // Create audio element
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Listeners to keep state in sync if ended or paused externally
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onError = () => setAudioError(true);

    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    // Try starting audio after user interaction or if browser allows
    const handleInitialAutoPlay = () => {
      audio.play().then(() => {
        setIsPlaying(true);
        // Remove listener once successful
        window.removeEventListener('click', handleInitialAutoPlay);
      }).catch(() => {
        // Autoplay blocked, which is completely expected. Wait for direct click.
      });
    };

    window.addEventListener('click', handleInitialAutoPlay);

    return () => {
      audio.pause();
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
      window.removeEventListener('click', handleInitialAutoPlay);
      audioRef.current = null;
    };
  }, []);

  // Sync volume checks
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.warn("Audio playback failed or was interrupted:", err);
      });
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0) {
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end select-none transform scale-90 sm:scale-100 origin-bottom-right">
      
      {/* Balloon notification prompt to toggle lo-fi */}
      {showControls && (
        <div className="bg-yellow-100 border-2 border-black rounded-lg p-2.5 mb-2.5 shadow-[3px_3px_0px_#000] w-64 text-left animate-bounce [animation-duration:3s]">
          <div className="font-space font-extrabold text-[11px] text-black uppercase flex items-center justify-between mb-1">
            <span>🎧 SEKTOR AUDIO LO-FI</span>
            <button 
              onClick={() => setShowControls(false)}
              className="text-black hover:text-[#e60023] font-sans font-bold cursor-pointer text-xs"
            >
              ✕
            </button>
          </div>
          <p className="text-[10px] text-gray-700 font-sans font-semibold leading-relaxed">
            Atur volume dan putar lagu melodi cinta romantis agar kuis semakin syahdu! 💕
          </p>
        </div>
      )}

      {/* Main player controls row with Neo-Brutalism styling theme */}
      <div className="flex items-center gap-2 bg-[#ffc0db] border-3 border-black rounded-xl p-2.5 shadow-[4px_4px_0px_0px_#000000] transition-all">
        
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className={`w-10 h-10 rounded-lg flex items-center justify-center border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer transition-all active:translate-y-0.5 active:shadow-[1px_1px_0px_#000] ${
            isPlaying ? 'bg-[#7ec8f8]' : 'bg-white'
          }`}
          title={isPlaying ? "Pause Track" : "Play Romantic Track"}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 text-black" strokeWidth={3} />
          ) : (
            <Play className="w-5 h-5 text-black ml-0.5" strokeWidth={3} />
          )}
        </button>

        {/* Volume Level slider and mute bundle */}
        <div className="flex items-center gap-1.5 px-1">
          <button
            onClick={toggleMute}
            className="text-black hover:text-[#e60023] transition-colors cursor-pointer"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-5 h-5" strokeWidth={2.5} />
            ) : (
              <Volume2 className="w-5 h-5" strokeWidth={2.5} />
            )}
          </button>
          
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-20 sm:w-24 accent-[#e60023] h-2.5 bg-white rounded-lg border-2 border-black cursor-pointer appearance-none range-sm overflow-hidden"
            title="Ubah Volume Musik"
          />
        </div>

        {/* Decorative mini status visualizer bar or music icon */}
        <button
          onClick={() => setShowControls(!showControls)}
          className={`w-10 h-10 rounded-lg border-2 border-black flex items-center justify-center cursor-pointer transition-all ${
            isPlaying ? 'bg-yellow-300 animate-pulse' : 'bg-white'
          } shadow-[2px_2px_0px_#000]`}
          title="Info Audio"
        >
          {isPlaying ? (
            <div className="flex items-end gap-0.5 h-4">
              <span className="w-1 bg-black rounded-sm animate-[bounce_0.8s_infinite_0.1s] h-3" />
              <span className="w-1 bg-black rounded-sm animate-[bounce_0.8s_infinite_0.3s] h-4" />
              <span className="w-1 bg-black rounded-sm animate-[bounce_0.8s_infinite_0.2s] h-2" />
            </div>
          ) : (
            <Music className="w-5 h-5 text-black" strokeWidth={2.5} />
          )}
        </button>
      </div>

      {/* Small status line */}
      <div className="bg-black text-[9px] text-white font-mono mt-1 px-2 py-0.5 rounded border border-black shadow-[1.5px_1.5px_0px_#000] flex items-center gap-1.5">
        <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-green-400 animate-ping' : 'bg-red-400'}`} />
        <span>
          {audioError ? "AUDIO ERROR" : isPlaying ? "LO-FI ROMANTIC ACTIVE" : "MUSIC PAUSED"}
        </span>
      </div>

    </div>
  );
}
