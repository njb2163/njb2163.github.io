import React, { useState } from "react";
import { game } from "./data";

// The game downloads several megabytes, so it only loads once someone plays.
const Game = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="game" aria-labelledby="game-title">
      <div className={playing ? "wrap game-playing" : "wrap game-intro"}>
        <div>
          <h2 id="game-title">{game.title}</h2>
          <p>{game.text}</p>
          <div className="actions">
            {!playing && (
              <button
                type="button"
                className="button play-here"
                onClick={() => setPlaying(true)}
              >
                Play here
              </button>
            )}
            <a
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="play-full"
            >
              Play full screen
            </a>
          </div>
        </div>
        {playing ? (
          <iframe
            src={game.url}
            title="Mansion mystery game"
            allow="fullscreen; autoplay"
            onLoad={(event) => event.target.focus()}
          />
        ) : (
          <img
            src={`${process.env.PUBLIC_URL}/images/mansion-cover.jpg`}
            alt="Mansion mystery: a cutaway mansion at night, with a library, music room, study, kitchen and greenhouse"
            width="1200"
            height="630"
            loading="lazy"
          />
        )}
      </div>
    </section>
  );
};

export default Game;
