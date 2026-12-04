
import React, { useState } from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [mode, setMode] = useState("text");
  const [prompt, setPrompt] = useState("");
  const [photo, setPhoto] = useState(null);

  return (
    <main className="app">
      <header>
        <h2>🎬 VisionAI Studio</h2>
        <span>CREATE WITHOUT LIMITS</span>
      </header>

      <section className="hero">
        <p className="tag">YOUR CREATIVE AI STUDIO</p>
        <h1>Turn your imagination<br />
          into <span>beautiful videos.</span>
        </h1>
        <p>Create something extraordinary with AI.</p>
      </section>

      <section className="studio">
        <h2>Create your video</h2>

        <div className="tabs">
          <button onClick={() => setMode("text")}
            className={mode === "text" ? "active" : ""}>
            ✍️ Text to Video
          </button>
          <button onClick={() => setMode("photo")}
            className={mode === "photo" ? "active" : ""}>
            🖼️ Photo to Video
          </button>
        </div>

        {mode === "text" ? (
          <textarea
            placeholder="Describe the video you imagine..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
          />
        ) : (
          <div className="upload">
            <input type="file" accept="image/*"
              onChange={e => {
                if (e.target.files[0])
                  setPhoto(URL.createObjectURL(e.target.files[0]));
              }}
            />
            {photo && <img src={photo} alt="Your upload" />}
            <p>Upload a photo to get started</p>
          </div>
        )}

        <label>Choose your style</label>
        <select>
          <option>Cinematic</option>
          <option>Fashion & Luxury</option>
          <option>Realistic</option>
          <option>Animation</option>
          <option>Traditional</option>
          <option>Social Media</option>
        </select>

        <button className="generate"
          onClick={() => alert("Your studio is ready for the video generation engine!")}>
          ✨ Generate Video
        </button>

        <p className="note">
          Your creative journey starts here.
        </p>
      </section>

      <footer>VISIONAI STUDIO · CREATE YOUR OWN WORLD</footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
