import type { CSSProperties } from "react"
import { AllGatefoldTypes, BigBoxTypes, BoxShelfDirection } from "../lib/enums"
import type { BoxSides, Game } from "../lib/types"
import BoxSide from "./BoxSide"

export type BoxProps = {
	g:Game
	images:BoxSides
}

export default function RegularBox({g,images}:BoxProps)
{
    const dpi = 30
    let gatefold = AllGatefoldTypes.has(g.box_type)
    let gateStyles:CSSProperties = {transformOrigin:'0px 0px '+g.d/2*dpi+'px'}
    if(g.box_type == BigBoxTypes.Big_Box_With_Vertical_Gatefold)
    {
        gateStyles = {transformOrigin:g.w*dpi/2+'px '+-g.h*dpi+'px '+g.d*dpi/2+'px'}
    }
    else if(g.box_type == BigBoxTypes.Big_Box_With_Back_Gatefold)
    {
        gateStyles = {transformOrigin:'0px '+-g.h*dpi+'px '+g.d*dpi/2+'px', transform:'translateZ('+-g.d*dpi+'px)'}
    }

    return <>
        <BoxSide facing={g.dir} type="top" file={images.top} style={{width:g.w*dpi, height:g.d*dpi, transform:'rotateX(90deg)', top:-((g.h+g.d/2)*dpi)+'px'}} />
        
        {(!gatefold || (gatefold && g.gatefold_transparent)) && 
            <BoxSide facing={g.dir} type="front" file={images.front} style={{height:g.h*dpi, width:g.w*dpi, transform:'translateZ('+g.d/2*dpi+'px) translateX(0px)', top: -g.h*dpi+'px'}} />
        }
        
        {(g.dir == BoxShelfDirection.left) && 
            <BoxSide facing={g.dir} type="back" file={images.back} style={{height:g.h*dpi, width:g.w*dpi, transform:'rotateY(180deg) translateZ('+g.d/2*dpi+'px)', top: -g.h*dpi+'px'}} />
        }

        <BoxSide facing={g.dir} type="left" file={images.left} style={{height:g.h*dpi, width:g.d*dpi, transform:'rotateY(-90deg) translateX(-'+(g.d/2)*dpi+'px)', top: -g.h*dpi+'px'}} />

        {(g.dir == BoxShelfDirection.front) && 
            <BoxSide facing={g.dir} type="right" file={images.right} style={{height:g.h*dpi, width:g.d*dpi, transform:'rotateY(90deg) translateX(-'+(g.d/2)*dpi+'px) translateZ('+g.w*dpi+'px)', top: -g.h*dpi+'px'}} />
        }

        {/* {active && 
            <BoxSide facing={g.dir} type="bottom" file={images.bottom} style={{width:g.w*dpi, height:g.d*dpi, transform:'rotateX(-90deg)', top:-((g.d/2)*dpi)+'px'}} />
        } */}
        {
            AllGatefoldTypes.has(g.box_type) && <div className="gatefold" style={gateStyles}>
                <BoxSide facing={g.dir} type="gatefront" file={images.gatefold0!} style={{height:g.h*dpi, width:g.w*dpi, transform:'translateZ('+g.d/2*dpi+'px) translateX(0px)', top: -g.h*dpi+'px'}} />
            </div>
        }
    </>
}