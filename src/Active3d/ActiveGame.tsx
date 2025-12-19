import { Canvas } from "@react-three/fiber";
import { useStore } from "../Store";

import { IsTouchDevice } from "../Utils";
import { AllGatefoldTypes } from "../lib/enums";
import BigBox from "./BigBox";
import BackBlur from "./BackBlur";

export default function ActiveGame(){    
    const {activeGame} = useStore();

    return (
        activeGame && <div className="activeBigBoxContainer">
            <Canvas performance={{ min: 0.2, max:0.5 }} gl={{ 
                powerPreference: "high-performance",
                antialias: false,
                alpha: false, // Disable if you don't need transparency
                stencil: false, // Disable if you don't need stencil buffer
                depth: true, // Usually needed for 3D
            }}
            onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0); // black with 0 alpha
            }} shadows={false}>
                <ambientLight intensity={1.6} />
                <BackBlur css={true} />
                <BigBox g={activeGame} position={{x:0,y:0,z:IsTouchDevice() ? -10 : -6}} onShelf={false} />
		    </Canvas>

            <div id="controls">
                <span className="font-bold">Drag:</span> Rotate 
                |&nbsp;<span className="font-bold">Ctrl-Drag:</span> Move
                {AllGatefoldTypes.has(activeGame.box_type) && <span>|&nbsp;<span className="font-bold">D-Click:</span> Open</span>}
            </div>
        </div>
    )
}