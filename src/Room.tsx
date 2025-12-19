import { useEffect, useRef, useState } from 'react'
import Shelf from './Shelf';
import type { ShelfProps, ShelvesProps } from './lib/types';
import { useStore } from './Store';
import { useGesture } from '@use-gesture/react';

export default function Room({shelves}:ShelvesProps)
{
    const dpi = 30;
    const shelfLength:number = 100*dpi;
    const effectRan = useRef(false);
    const { cameraMoving, setCameraMoving } = useStore();
    const [cameraPos, setCameraPos] = useState<{x:number,y:number,z:number}>({x:0, y:0, z:320});

    const camera = useRef<HTMLDivElement>(null)
    const scene = useRef<HTMLDivElement>(null)

    useEffect(() => {
        //TODO: could be better
        if (!effectRan.current) {
            effectRan.current = true;

            setCameraMoving(true)
            setCameraPos({
                x:(Math.floor(Math.random() * 1900) - 1600),
                y:(Math.floor(Math.random() * 1600) - 1600),
                z:320
            })
            setTimeout(() => {setCameraMoving(false)},100)
        }
    },[])

    const bind = useGesture({
        onDrag: ({ delta: [x, y], timeStamp, event }) => {
            event.stopPropagation()

            if(event.type == 'pointermove' && camera.current)
            {
                if(!cameraMoving)
                {
                    setCameraMoving(true)
                }
                x = cameraPos.x + x
                y = cameraPos.y + y

                setCameraPos({x:x,y:y,z:cameraPos.z})
            }
            else if(event.type == 'pointerup')
            {
                setCameraMoving(false)
            }

            return timeStamp;
        },

        onWheel: ({wheeling,direction}) => {
            if(wheeling)
            {
                let dir = direction[1]
                let newZoom = cameraPos.z+(20*-dir)
                if(newZoom < -100 || newZoom >= 320)
                {
                    return
                }
                
                setCameraPos({x:cameraPos.x,y:cameraPos.y,z:newZoom})
            }
        }
    })

	return(
        <div className='scene' {...bind()} ref={scene}>
            <div ref={camera} className={"camera"+(cameraMoving ? ' moving' : '')} style={{transform:'translateX('+cameraPos.x+'px) translateY('+cameraPos.y+'px) translateZ('+cameraPos.z+'px)'}}>
                <div className="shelves">
                    {shelves && shelves.map((s:ShelfProps, index:number) => <Shelf shelfY={s.shelfY} key={index} games={s.games} width={shelfLength} /> )}
                </div>
            </div>
        </div>
    )
}