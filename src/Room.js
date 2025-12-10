import React, { useState } from "react";
import LightSwitch from "./LightSwitch";

function Room() {
  const [isLightOn, setIsLightOn] = useState(false);

  const toggleLight = () => {
    setIsLightOn(!isLightOn);
  };

  const roomStyle = {
    backgroundColor: isLightOn ? "#fff7a5" : "#1a1a1a",
    color: isLightOn ? "black" : "white",
    height: "100vh",
    transition: "0.5s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  };

  return (
    <div style={roomStyle}>
      <h2>{isLightOn ? "The room is bright" : "The room is dark"}</h2>

      {/* Child Component */}
      <LightSwitch isOn={isLightOn} toggleLight={toggleLight} />
    </div>
  );
}

export default Room;
