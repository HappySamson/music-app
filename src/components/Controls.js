import React from "react";

const Controls = ({ isPlaying, togglePlay, nextSong, prevSong, shuffle, setShuffle }) => {
  return (
    <div className="controls">
      <button onClick={prevSong}>⏮️</button>
      <button onClick={togglePlay}>{isPlaying ? "⏸️" : "▶️"}</button>
      <button onClick={nextSong}>⏭️</button>
      <button
        onClick={() => setShuffle(!shuffle)}
        style={{ color: shuffle ? "green" : "black" }}
      >
        🔀
      </button>
    </div>
  );
};

export default Controls;
