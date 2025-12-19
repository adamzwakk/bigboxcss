import './3dshelf.scss'

import Room from './Room'

import type { Game3D, ShelfProps } from "./lib/types";
import { forEach } from "lodash";
import { BigBoxTypes, BoxShelfDirection } from "./lib/enums";
import ActiveGame from './Active3d/ActiveGame';
import { useEffect, useState } from 'react';


export default function MainShelves() {
    const [activeShelf, setActiveShelf] = useState<Array<ShelfProps>>([])

    useEffect(() => {
        const dpi = 30;
        const shelfLength = 100
        const games = [
            {
                "id":"1",
                "title": "3-D Ultra Minigolf",
                "slug": "3-d-ultra-minigolf-us-windows",
                "year": 1997,
                "platform": "Windows",
                "variant": "US",
                "w": 8.75,
                "h": 10.25,
                "d": 1.875,
                "dir": 0,
                "images": {
                    "front": "/scans/3-d-ultra-minigolf-us-windows/3-d-ultra-minigolf-us-windows_box_0.webp",
                    "back": "/scans/3-d-ultra-minigolf-us-windows/3-d-ultra-minigolf-us-windows_box_3.webp",
                    "left": "/scans/3-d-ultra-minigolf-us-windows/3-d-ultra-minigolf-us-windows_box_1.webp",
                    "right": "/scans/3-d-ultra-minigolf-us-windows/3-d-ultra-minigolf-us-windows_box_2.webp",
                    "top": "/scans/3-d-ultra-minigolf-us-windows/3-d-ultra-minigolf-us-windows_box_4.webp",
                    "bottom": "/scans/3-d-ultra-minigolf-us-windows/3-d-ultra-minigolf-us-windows_box_5.webp",
                    "gatefold0": "/img/default_box_texture.jpg",
                    "gatefold1": "/img/default_box_texture.jpg",
                    "gatefold2": "/img/default_box_texture.jpg",
                    "gatefold3": "/img/default_box_texture.jpg"
                },
                "box_type": 0,
                "gatefold_transparent": false,
                "textureFileName": "/scans/3-d-ultra-minigolf-us-windows/box.glb",
                "sd": 0,
                "shelfX": 0,
                "shelfY": 0,
                "shelfZ": 0
            },
            {
                "id":"2",
                "title": "Day of the Tentacle",
                "slug": "day-of-the-tentacle-us-cd-rom-dos",
                "year": 1993,
                "platform": "DOS",
                "variant": "US CD-ROM",
                "w": 7.25,
                "h": 9.25,
                "d": 1.625,
                "dir": 0,
                "images": {
                    "front": "/scans/day-of-the-tentacle-us-cd-rom-dos/day-of-the-tentacle-us-cd-rom-dos_box_0.webp",
                    "back": "/scans/day-of-the-tentacle-us-cd-rom-dos/day-of-the-tentacle-us-cd-rom-dos_box_3.webp",
                    "left": "/scans/day-of-the-tentacle-us-cd-rom-dos/day-of-the-tentacle-us-cd-rom-dos_box_1.webp",
                    "right": "/scans/day-of-the-tentacle-us-cd-rom-dos/day-of-the-tentacle-us-cd-rom-dos_box_2.webp",
                    "top": "/scans/day-of-the-tentacle-us-cd-rom-dos/day-of-the-tentacle-us-cd-rom-dos_box_4.webp",
                    "bottom": "/scans/day-of-the-tentacle-us-cd-rom-dos/day-of-the-tentacle-us-cd-rom-dos_box_5.webp",
                    "gatefold0": "/img/default_box_texture.jpg",
                    "gatefold1": "/img/default_box_texture.jpg",
                    "gatefold2": "/img/default_box_texture.jpg",
                    "gatefold3": "/img/default_box_texture.jpg"
                },
                "box_type": 5,
                "gatefold_transparent": false,
                "textureFileName": "/scans/day-of-the-tentacle-us-cd-rom-dos/box.glb",
                "sd": 0,
                "shelfX": 0,
                "shelfY": 0,
                "shelfZ": 0,
                "series": "Maniac-Mansion-1",
                "links": {
                "steam": "https://store.steampowered.com/app/388210/Day_of_the_Tentacle_Remastered/",
                "gog": "http://www.gog.com/game/day_of_the_tentacle_remastered"
                }
            },
            {
                "id":"3",
                "title": "MechWarrior 3",
                "slug": "mechwarrior-3-us-windows",
                "year": 1999,
                "platform": "Windows",
                "variant": "US",
                "w": 7.9375,
                "h": 9.625,
                "d": 1.5625,
                "dir": 0,
                "images": {
                    "front": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_0.webp",
                    "back": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_3.webp",
                    "left": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_1.webp",
                    "right": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_2.webp",
                    "top": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_4.webp",
                    "bottom": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_5.webp",
                    "gatefold0": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_6.webp",
                    "gatefold1": "/scans/mechwarrior-3-us-windows/mechwarrior-3-us-windows_box_7.webp",
                    "gatefold2": "/img/default_box_texture.jpg",
                    "gatefold3": "/img/default_box_texture.jpg"
                },
                "box_type": 8,
                "gatefold_transparent": false,
                "textureFileName": "/scans/mechwarrior-3-us-windows/box.glb",
                "sd": 0,
                "shelfX": 0,
                "shelfY": 0,
                "shelfZ": 0
            },
        ]
        
        try {
            let shelfOffset = parseFloat((Math.random() * (1 - 0.05) + 0.05).toFixed(2))
            let activeWidth:number = shelfOffset
            let shelfGames:Array<Game3D> = [];
            let shelfY:number = 0
            let activeShelf:Array<ShelfProps> = []
            let shelfHeight = 0
            let shelfX:number = shelfOffset;
            let lastBox:Game3D;
            
            forEach(games as Game3D[], function(g:Game3D)
            {        
                if(g.h! > shelfY)
                {
                    shelfY = g.h
                }

                g.sd = g.d
                if(g.dir == BoxShelfDirection.left)
                {
                    shelfX = shelfOffset + g.d/2
                    // LEFT
                    if(lastBox){
                        //put it beside previous game
                        if(lastBox.dir == BoxShelfDirection.front)
                        {
                            shelfX = lastBox.shelfX! + (lastBox.w/2) + (g.d/2); //centerpoint of last game + half the depth of last game + half the depth of current game
                        }
                        else
                        {
                            shelfX = lastBox.shelfX! + (lastBox.d/2) + (g.d/2); //centerpoint of last game + half the depth of last game + half the depth of current game
                        }
                    }
                }
                else
                {
                    shelfX = shelfOffset + g.w/2;
                    g.sd = g.w
                    // FRONT
                    if(lastBox){
                        //put it beside previous game
                        if(lastBox.dir == BoxShelfDirection.front)
                        {
                            shelfX = lastBox.shelfX! + (lastBox.w/2) + (g.w/2); //centerpoint of last game + half the depth of last game + half the depth of current game
                        }
                        else
                        {   
                            shelfX = lastBox.shelfX! + (lastBox.d/2) + (g.w/2); //centerpoint of last game + half the depth of last game + half the depth of current game
                        }
                    }
                }

                if(g.box_type == BigBoxTypes.Eidos_Trapezoid)
                {
                    g.sd = g.w
                }

                g.shelfX = shelfX;
                lastBox = g;

                activeWidth += g.sd*dpi
                // if(activeWidth < shelfLength)
                // { 
                    shelfGames.push(g);
                // }
                // else
                // {
                //     if(activeShelf.length > 0){
                //         shelfHeight += ((shelfY+1.5)*dpi)+50
                //     }
                //     else
                //     {
                //         shelfHeight = (shelfY*dpi)+50
                //     }
                //     activeShelf.push({games:shelfGames, shelfY:shelfHeight, width:shelfLength})
                //     g.shelfX = shelfOffset+g.sd/2
                //     shelfGames = [g]
                //     activeWidth = g.sd*dpi
                //     shelfY = g.h
                //     shelfX = g.shelfX;
                // }
            });
            activeShelf.push({games:shelfGames, shelfY:shelfHeight+(((shelfY+1.5)*dpi)+50), width:shelfLength}) // put last games on bottom shelf

            setActiveShelf(activeShelf)
        } catch (e:any) {
            console.error(e);
            throw new Error(e).message;
        }
    },[])

    return (
        <>
            <Room shelves={activeShelf} />
            <ActiveGame />
            <div id="topLogo">
                <a href="/" className="logoContain mb-2 block">
                    <div className="mainLogo">
                        <img src="/img/logo_filled.png" alt="Logo"/>
                    </div>
                    <div className="mainLogoText">
                        <h1 className='font-bold'>BigBoxDB</h1>           
                        <h2 className='font-bold'>an elegant wrapping<br/>from a more civilized age</h2>
                    </div>
                </a>
            </div>
        </>
    );
}