import React from "react";
import { Entity } from "aframe-react";

interface HelloNameProps {
  name: string;
}

const HelloName: React.FC<HelloNameProps> = ({ name }) => {
  return (
    <Entity 
      primitive="a-text" 
      value={`¡Hola, ${name}!`} 
      position={{ x: 0, y: 2, z: -3 }} 
      align="center" 
      color="#FFFFFF" 
      width={4} 
    />
  );
};

export default HelloName;

