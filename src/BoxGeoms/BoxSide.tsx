import { type CSSProperties, useEffect, useRef } from "react"
import { BoxShelfDirection } from "../lib/enums"
import { useStore } from "../Store"

interface BoxImgSide {
    type:string,
    file:string,
    facing:BoxShelfDirection,
    style: CSSProperties
}

export default function BoxSide({type,file,facing,style}:BoxImgSide){
    const thisSide = useRef<HTMLDivElement>(null)
    const visible = useRef(true)
    const {cameraMoving} = useStore()

    useEffect(() => {
        let interval: number
        if(cameraMoving)
        {
            interval = setInterval(() => {
                visible.current = checkIfVisible()
            },100)
        }
        return () => {
            if (interval)
            {
                
                clearInterval(interval)
            } 
        }
    },[cameraMoving])

    const checkIfVisible = function()
    {
        if(thisSide.current)
        {
            // frustrum culling attempt
            let wc = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
            //let hc = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0)
            let b = thisSide.current
            let d = b.getBoundingClientRect()

            if(facing == BoxShelfDirection.left)
            {
                if(type == 'back' && d.left <= (wc/2))
                {
                    return false
                }
                else if((type == 'front' || type == 'gatefront') && d.left >= (wc/2))
                {
                    return false
                }
            }
            else if(facing == BoxShelfDirection.front)
            {
                if(type == 'left' && d.left <= (wc/2))
                {
                    return false
                }
                else if(type == 'right' && d.left >= (wc/2))
                {
                    return false
                }
            }

            if(type == 'top' && d.top < 0)
            {
                return false
            }
        }

        return true
    }


    return(
        <div ref={thisSide} className={"face "+type} style={style}>
            {visible.current && <img width={Number(style.width)+100} height={Number(style.height)+100} alt="" src={file} />}
        </div>
    )
}