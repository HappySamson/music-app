import React, { useEffect, useState } from "react";
import Player from "./components/Player";

const App = () => {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    fetch("/songs.json")
      .then((res) => res.json())
      .then((data) => setSongs(data))
      .catch((err) => console.error("Failed to load songs:", err));
  }, []);

  return (
    <div className="app">
      <h1>Sam Music Player 🎵</h1>
      {songs.length > 0 ? <Player songs={songs} /> : <p>Loading songs...</p>}
    </div>
  );
};

export default App;
