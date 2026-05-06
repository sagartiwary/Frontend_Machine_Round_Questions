import { useState } from "react";
import { colorNameToHex } from "../utils/colorData";

const ColorExplorer = () => {
  const [colorText, setColorText] = useState("");
  const handleColorSearch = (color) => {
    const colorBox = document.querySelector(".color-box");
    const preview = colorBox.querySelector(".preview");
    const nameEl = colorBox.querySelector("[data-testid='color-name']");
    const hexEl = colorBox.querySelector("[data-testid='color-hex']");
    const isValidColor = colorNameToHex(color);

    if (!isValidColor) {
      preview.style.display = "none";
      nameEl.textContent = "Sorry, I couldn't recognize that color.";
      nameEl.style.color = "red";
      hexEl.textContent = ""; 
      return;
    }

    preview.style.backgroundColor = isValidColor;
    nameEl.textContent = `Name: ${color}`;
    hexEl.textContent = `Hex: ${isValidColor}`;
  };
  return (
    <div className="container">
      <h1>Color Explorer</h1>
      <div className="input-section">
        <input
          type="text"
          data-testid="color-input"
          placeholder="Type a color name e.g. lavender"
          value={colorText}
          onChange={(e) => setColorText(e.target.value)}
        />
        <button
          data-testid="search-button"
          onClick={() => handleColorSearch(colorText)}
        >
          🔍
        </button>
      </div>
      <div className="color-box" data-testid="color-box">
        <div
          className="preview"
          role="presentation"
          data-testid="color-preview"
        ></div>
        <p data-testid="color-name">
          <strong>Name:</strong>
        </p>
        <p data-testid="color-hex">
          <strong>Hex:</strong>
        </p>
      </div>
    </div>
  );
};

export default ColorExplorer;
