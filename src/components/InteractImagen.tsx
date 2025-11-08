import React, { useState } from "react";
import { Entity } from "aframe-react";

interface InteractImagenProps {
  initialImage: string;
  text: string;
  position?: { x: number; y: number; z: number };
}

const InteractImagen: React.FC<InteractImagenProps> = ({
  initialImage,
  text,
  position = { x: 0, y: 2, z: -3 },
}) => {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  return (
    <>
      {!clicked ? (
        <Entity
          primitive="a-image"
          src={initialImage}
          position={position}
          width={2}
          height={2}
          events={{ click: handleClick }}
        />
      ) : (
        <Entity
          primitive="a-text"
          value={text}
          position={position}
          width={4}
          align="center"
          color="#FFFFFF"
        />
      )}
    </>
  );
};

export default InteractImagen;
