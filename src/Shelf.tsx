import BigBox from "./BigBox";
import type { Game3D, ShelfProps } from "./lib/types";

export default function Shelf({games, shelfY}:ShelfProps)
{
    return (
        <div className="shelf" style={{top:shelfY}}>
            <div className="shelfface top">{games.map((g:Game3D) => 
                <BigBox key={g.id.toString()} g={g} position={{x:g.shelfX!,y:0}} /> )}
            </div>
            <div className="shelfface right"></div>
            <div className="shelfface bottom"></div>
            <div className="shelfface front"></div>
            <div className="shelfface left"></div>
        </div>
    )
}