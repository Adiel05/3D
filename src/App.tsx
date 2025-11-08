import React from "react";
import "aframe";
import { Scene, Entity } from "aframe-react";
import InteractImagen from "./components/InteractImagen";

const App: React.FC = () => {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Escena 3D con Imagen Interactiva</h1>
      <Scene embedded style={{ width: "100%", height: "500px" }}>

        <Entity primitive="a-sky" src="/Imagen3D.jpg" />


        <InteractImagen
          initialImage="/ben10.jpg"
          text="[Del espacio le llegó algo muy especial
Y lo atrapó y todos sus secretos él sabrá
Con superpoderes el cambió y ahora es
Ben 10 (Ben 10)

Y si lo ves, prepárate, pues te sorprenderá
En extraterrestre él se convertirá
Y en un segundo en su forma cambiará
Es Ben 10 (Ben 10)

Y cualquier caso resolverá
Vence al mal en cualquier lugar
El miedo nunca lo detendrá
Y de los rufianes él nos salvará

Ben 10]"
          position={{ x: 0, y: 2, z: -3 }}
        />



        <Entity primitive="a-light" type="ambient" color="#445451" />
        <Entity
          primitive="a-light"
          type="directional"
          position={{ x: -2, y: 4, z: -3 }}
          intensity={0.5}
        />


        <Entity primitive="a-camera">
          <Entity
            primitive="a-cursor"
            fuse={false}
            geometry={{ primitive: "ring", radiusInner: 0.01, radiusOuter: 0.02 }}
            material={{ color: "black", shader: "flat" }}
          />
        </Entity>
      </Scene>
    </div>
  );
};

export default App;
