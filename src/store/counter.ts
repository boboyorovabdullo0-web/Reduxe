import { create } from "zustand";
import axios from 'axios'
const api = "http://37.27.29.18:8001/api/to-dos"
export const imgename = "http://37.27.29.18:8001/images"

export interface IImage {
    id: number,
    imageName: string
}

export interface Iddata {
    id: number,
    name: string,
    description: string,
    image: IImage[]
}


export const useCount = create((set, get) => ({

}))