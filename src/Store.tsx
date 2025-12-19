import {create} from "zustand";
import type { BigBoxTypeOrAbandonware, Game, Game3D, SearchIndex, ShelfProps } from "./lib/types";
import {IsTouchDevice} from "./Utils";
import { BigBoxTypes } from "./lib/enums";

interface BigBoxDBState {
    activeGame:Game3D|null
    goToSearchedGame:Game|SearchIndex|null
    shouldHover:Array<SearchIndex>|null
    controlsEnable:boolean
    toggleGatefold:boolean
    shelfNum:number,
    showFaq:boolean,
    cameraMoving:boolean,
    searchIndex:Array<SearchIndex>
    userScreenState:string
    isDragging: boolean,
    shelfLength: number,
    activeShelves:Array<ShelfProps>,
    activeTypes:BigBoxTypeOrAbandonware[];
    setGoToSearchedGame:(g:Game|SearchIndex|null) => void
    setControlsEnable:(e:boolean) => void
    setActiveGame: (g:Game3D|null) => void
    setShouldHover: (g:Array<SearchIndex>) => void
    setToggleGatefold:(e:boolean) => void
    setShelfNum:(n:number) => void
    setShowFaq:(e:boolean) => void
    setCameraMoving:(e:boolean) => void
    setSearchIndex: (games:Array<SearchIndex>) => void
    setUserScreenState:(e:string) => void
    setIsDragging:(e:boolean) => void
    setShelfLength:(e:number) => void
    setActiveShelves: (games:Array<ShelfProps>) => void
    setActiveTypes:(types:BigBoxTypeOrAbandonware[]) => void
}

export const useStore = create<BigBoxDBState>((set) => ({
    controlsEnable:true,
    shouldHover:null,
    activeGame:null,
    goToSearchedGame:null,
    toggleGatefold:false,
    shelfNum:0,
    showFaq:false,
    cameraMoving:false,
    searchIndex:[],
    userScreenState:'none',
    isDragging: false,
    shelfLength: IsTouchDevice() ? 40 : 100,
    activeShelves: [],
    activeTypes:[...Object.values(BigBoxTypes).filter((v): v is BigBoxTypes => typeof v === 'number'), -1],

    setShowFaq: (e) => {
        set((state) => ({
            showFaq: e
        }));
    },

    setShelfNum: (e) => {
        set((state) => ({
            shelfNum: e
        }));
    },

    setGoToSearchedGame: (e: Game|SearchIndex|null) => {
        set((state) => ({
            goToSearchedGame: e
        }));
    },

    setToggleGatefold: (e) => {
        set((state) => ({
            toggleGatefold: e
        }));
    },

    setControlsEnable: (e) => {
        set((state) => ({
            controlsEnable: e
        }));
    },

    setShouldHover: (g: Array<SearchIndex>) => {
        set((state) => ({
            shouldHover: g
        }));
    },

    setActiveGame: (g: Game3D|null) => {
        set((state) => ({
            activeGame: g
        }));
    },

    setCameraMoving: (e) => {
        set((state) => ({
            cameraMoving: e
        }));
    },

    setSearchIndex: (games:Array<SearchIndex>) => {
        set((state) => ({
            searchIndex:[
                ...state.searchIndex,
                ...games
            ]
        }));
    },

    setUserScreenState: (e) => {
        set((state) => ({
            userScreenState: e
        }));
    },

    setIsDragging: (dragging: boolean) => set({ isDragging: dragging }),

    setShelfLength: (e) => {
        set((state) => ({
            shelfLength: e
        }));
    },

    setActiveShelves: (e) => {
        set((state) => ({
            activeShelves: e
        }));
    },

    setActiveTypes: (e) => {
        set((state) => ({
            activeTypes: e
        }));
    },
}));
