import { type CSSProperties, useEffect, useMemo, useRef, useState, type PointerEvent } from "react"
import type { Box2DProps } from "./lib/types";
import RegularBox from "./BoxGeoms/RegularBox";
import { useStore } from "./Store";
import { BigBoxTypes, BoxShelfDirection } from "./lib/enums";
import EidosTrapBox from "./BoxGeoms/EidosTrapBox";

export default function BigBox({g,position}:Box2DProps)
{
    const [active, setActive] = useState(false)
    
    const zOffset = useRef((Math.random() * (15 - 5) + 5))
    const visible = useRef(false)
    const thisBox = useRef<HTMLDivElement>(null)
    
    const { setActiveGame, activeGame, goToSearchedGame, setSearchIndex, cameraMoving } = useStore();

    const dpi = 30
    const shelfStyles = useMemo<Array<CSSProperties>>(() => {
        let a:Array<CSSProperties> = []; 
        a[BoxShelfDirection.left] = {top:position.x*dpi, width:g.d*dpi}
        a[BoxShelfDirection.front] = {top:position.x*dpi, transform: 'rotateX(-90deg) rotateY(-90deg) translateX(-'+(g.w*dpi)/2+'px) translateZ('+-(g.d*dpi)/2+'px)'}
        return a 
    },[])
    
    const cullbuffer = 300

    useEffect(() => {
        if(thisBox.current)
        {
            let d = thisBox.current.getBoundingClientRect()
            setSearchIndex([{id:g.id,x:d.left+(g.sd*dpi),y:d.top}])

            thisBox.current.style.left = zOffset.current+'px' // intentional uneven placement
            setTimeout(() => {
                visible.current = checkIfVisible()
            },100)
        }

    },[])

    useEffect(() => {
        let interval:number
        if(cameraMoving)
        {
            interval = setInterval(() => {visible.current = checkIfVisible()},100)
        }
        
        return () => {
            if (interval)
            {
                
                clearInterval(interval)
            } 
        }
    },[cameraMoving])

    useEffect(() => {
        if(goToSearchedGame && thisBox.current && goToSearchedGame.id == g.id)
        {
            activate(null)
        }
    },[goToSearchedGame])

    const checkIfVisible = function()
    {
        if(thisBox.current)
        {
            // frustrum culling attempt
            let vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
            let vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0)
            let b = thisBox.current
            let d = b.getBoundingClientRect()
            
            if(d.x + (g.sd*dpi) + cullbuffer < 0 || d.x >= vw + cullbuffer || d.y >= vh+500 || d.y < 0)
            {
                return false
            }
        }

        return true
    }

    const activate = (e: PointerEvent<HTMLDivElement>|null) =>
    {
        if(e !== null)
        {
            e.stopPropagation()
        }
        if(e && e.button && e.button !== 0)
        {
            return // no right clicks can activate
        }
        if(thisBox.current)
        {
            setActive(true)
            setActiveGame(g)
        }
    }

    useEffect(() => {
        if(activeGame == null)
        {
            setActive(false)
        }
    },[activeGame])

    return(
        <div ref={thisBox} onPointerDown={activate} data-slug={g.slug} className={'bigbox onShelf dir-'+(g.dir == BoxShelfDirection.left ? 'left' : 'front')+' type-'+g.box_type+' '+(active ? 'hiding' : '')} style={shelfStyles[g.dir]}>
            { (visible.current && g.box_type !== BigBoxTypes.Eidos_Trapezoid) && <RegularBox images={g.images!} g={g} /> }
            { (visible.current && g.box_type == BigBoxTypes.Eidos_Trapezoid) && <EidosTrapBox images={g.images!} g={g} /> }
        </div>
    )
}