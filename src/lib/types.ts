import { ObjectId, WithId, Document } from "mongodb"
import { BoxGeometry, BufferGeometry } from "three"
import { BigBoxTypes, BoxShelfDirection } from "./enums"

export type ShelvesProps = {
    shelves:Array<ShelfProps>
}

export type ShelfProps = {
    games:Array<Game3D>,
    shelfY:number,
    width:number
}

export type BoxProps = {
	g:Game3D,
    active?:boolean,
	position:{
        x:number,
        y:number
    }
}

export type Box3DProps = BoxProps & {
	position: {x:number, y:number, z:number}
}

export type Box2DProps = BoxProps & {
    g: Game
}

export type SearchIndex = {
	id:string|ObjectId,
	name?:string,
	slug?:string,
	x?:number,
	y?:number
}

type BoxLinks = {
	steam: string,
	gog: string
}

export type BoxSides = {
	front: string,
	left: string,
	right: string,
	back: string,
	top: string,
	bottom: string,
	gatefold0?: string,
	gatefold1?: string,
	gatefold2?: string,
	gatefold3?: string
}

export type Game = {
	// initial values
	id: ObjectId|string,
	title: string,
	slug: string,
	images?: BoxSides
	box_type: BigBoxTypes,
	year:number,
	platform:string,
	variant:string,
	
	links?: BoxLinks,
	series?: string,

	gatefold_transparent: boolean,
	dir: BoxShelfDirection,
	
	w: number,
	d: number,
	h: number,

	scan_notes?: string
	contributed_by?: string
	description?: string
	worth_front_view?: boolean
}

export type Game3D = Game &
{
	sd: number,
	shelfX?: number,
	shelfY?: number,
    shelfZ?: number,
	textureFileName?: string,
    boxGeo?: BufferGeometry|BoxGeometry,
}

export interface MongoGame extends WithId<Document> {
	_id: ObjectId,
	title: string,
	slug: string,
	variant:string,
	box_type: number,
	platform:string,
	description:string,
	year: number,
	height: number,
	width: number,
	depth: number,

	mobygames_id?: number,
	scan_notes?:string,
	contributed_by?:string
	worth_front_view?:boolean
	
	scans?: MongoScans,
	frontImage?: string,
	links?: BoxLinks,
	series?: string,
	gatefold_transparent?: boolean
}

type MongoScan = {
	path: string,
	'grid-path': string
}

export type MongoScans = {
	box:Array<MongoScan>
}

export type StatsProps = {
    name:string,
    count:number
	id?: number
}

export type GameInfoProps = {
	title: string,
	year: number,
	width: number,
	height: number,
	depth: number,
	images: BoxSides,
	platform: string,
	variant: string,
	scan_notes: string,
	type:BigBoxTypes,
	contributed_by:string,

	links: BoxLinks
}

export type BigBoxTypeOrAbandonware = BigBoxTypes | -1;