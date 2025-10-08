import React, { useState, useRef, useEffect } from "react";
import Controls from "./Controls";
import "./Player.css";

const Player = ({ songs }) => {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shuffle, setShuffle] = useState(false);

  const audioRef = useRef(new Audio(songs[currentSongIndex].src));

  useEffect(() => {
    audioRef.current.pause();
    audioRef.current = new Audio(songs[currentSongIndex].src);
    if (isPlaying) audioRef.current.play();
    setProgress(0);

    const interval = setInterval(() => {
      if (audioRef.current.duration && !isNaN(audioRef.current.duration)) {
        setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [currentSongIndex]);

  const togglePlay = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const nextSong = () => {
    if (shuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      setCurrentSongIndex(randomIndex);
    } else {
      setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    }
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  const handleProgressChange = (e) => {
    const duration = audioRef.current.duration;
    if (!isNaN(duration)) {
      const time = (e.target.value / 100) * duration;
      audioRef.current.currentTime = time;
      setProgress(e.target.value);
    }
  };

 const { title, artist, bgColor, gradientColors } = songs[currentSongIndex];

// Use gradientColors for dynamic background
const gradientStyle = {
  "--gradient-start": gradientColors[0],
  "--gradient-mid": gradientColors[1],
  "--gradient-end": gradientColors[2],
};

return (
  <div className="player" style={gradientStyle}>
    <div className="song-info hover-effect">
      <img
        src="/artist.jpg"
        alt={artist}
        className={`album-art ${isPlaying ? "playing" : ""}`}
      />
      <div>
        <h2>{title}</h2>
        <h4>{artist}</h4>
      </div>
    </div>

    <input
      type="range"
      min="0"
      max="100"
      value={progress}
      onChange={handleProgressChange}
      className="progress-bar"
    />

    <Controls
      isPlaying={isPlaying}
      togglePlay={togglePlay}
      nextSong={nextSong}
      prevSong={prevSong}
      shuffle={shuffle}
      setShuffle={setShuffle}
    />
  </div>
);
}
export default Player;
