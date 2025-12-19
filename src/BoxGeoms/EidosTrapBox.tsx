import type { BoxSides, Game } from "../lib/types"
import BoxSide from "./BoxSide"

export type BoxProps = {
	g:Game
	images:BoxSides
}

export default function EidosTrapBox({g,images}:BoxProps)
{
    const dpi = 30
    const sideHeight = 10.25

    return <>
        <BoxSide facing={g.dir} type="top" file={images.top} style={{width:172, height:g.d*dpi, transform:'rotateX(90deg)', top:-((g.h+g.d/2)*dpi)+'px', left:66}} />
        
        <BoxSide facing={g.dir} type="front" file={images.front} style={{height:g.h*dpi, width:g.w*dpi, transform:'translateZ('+g.d/2*dpi+'px) translateX(0px)', top: -g.h*dpi+'px'}} />
        {/* {active && <BoxSide facing={g.dir} type="back" file={images.back} style={{height:g.h*dpi, width:g.w*dpi, transform:'rotateY(180deg) translateZ('+g.d/2*dpi+'px)', top: -g.h*dpi+'px'}} /> } */}
        
        <BoxSide facing={g.dir} type="left" file={images.left} style={{height:sideHeight*dpi, width:g.d*dpi, transform:'rotateY(-90deg) rotateX(12.7deg) translateX(-'+(g.d/2)*dpi+'px)', top: -sideHeight*dpi+'px'}} />
        <BoxSide facing={g.dir} type="right" file={images.right} style={{height:sideHeight*dpi, width:g.d*dpi, transform:'rotateY(90deg) rotateX(12.7deg) translateX(-'+(g.d/2)*dpi+'px)', left: g.w*dpi, top: -sideHeight*dpi+'px'}} />

        {/* {active && <BoxSide facing={g.dir} type="bottom" file={images.bottom} style={{width:g.w*dpi, height:g.d*dpi, transform:'rotateX(-90deg)', top:-((g.d/2)*dpi)+'px'}} />} */}

        {
            <div className="gatefold" style={{transformOrigin:g.w*dpi/2+'px '+-g.h*dpi+'px '+g.d*dpi/2+'px'}}>
                <BoxSide facing={g.dir} type="gatefront" file={images.gatefold0!} style={{height:g.h*dpi, width:g.w*dpi, transform:'translateZ('+g.d/2*dpi+'px) translateX(0px)', top: -g.h*dpi+'px'}} />
            </div>
        }
    </>
}