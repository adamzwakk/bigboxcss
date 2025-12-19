import {useStore} from "../Store";
import {isEmpty} from "lodash";

export default function BackBlur({css}:{css:boolean}) {

    const { activeGame,setActiveGame, setControlsEnable, isDragging, /*setActiveGameInfo*/ } = useStore();

    const handleClick = function(e:any){
        e.stopPropagation()
        if(isDragging) { return; }
        if(!isEmpty(activeGame))
        {
            setControlsEnable(true)
            setActiveGame(null)
            //setActiveGameInfo(null)
        }
    }

    return(
        !isEmpty(activeGame) && 
        <mesh position-z={css ? -10 : 0} onPointerUp={(e) => {e.stopPropagation()}} onPointerEnter={(e) => {e.stopPropagation()}} onClick={handleClick}>
            <planeGeometry args={[1000,1000]} />
            <meshBasicMaterial color={0x000000} transparent={true} opacity={0.7} />
        </mesh>
    )
}