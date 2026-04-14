import { NextWeekFreeIcons } from '@hugeicons/core-free-icons'
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'
import { create } from 'zustand'

interface Iimage {
    imageName: string
}

interface IData {
    id: number
    name: string
    description: string
    isCompleted: boolean
}

export interface CounterState {
    value: number,
    data: IData[],
    images: Iimage[],
    isloading: boolean,
    iserror: boolean,
    selected: IData | null
}

const initialState: CounterState = {
    value: 0,
    data: [],
    isloading: true,
    iserror: false,
    selected: null
}


const api = "http://37.27.29.18:8001/api/to-dos"
const check = "http://37.27.29.18:8001/completed"
export const image = "http://37.27.29.18:8001/images"
export const getdata = createAsyncThunk("todo/getdata", async () => {
    try {
        const { data } = await axios.get(api)
        return data.data
    } catch (error) {
        console.error(error);
    }
})
export const Deletedata = createAsyncThunk("todo/deletedata", async (id, { dispatch }) => {
    try {
        await axios.delete(`${api}?id=${id}`)
        dispatch(getdata())
    } catch (error) {
        console.error(error);
    }
})
export const checkstatus = createAsyncThunk("todo/checkstatus", async (id, { dispatch }) => {
    try {
        await axios.put(`${check}?id=${id}`)
        dispatch(getdata())
    } catch (error) {
        console.error(error);
    }
})
export const adduser = createAsyncThunk("todo/adduser", async (formdata: FormData, { dispatch }) => {
    try {
        await axios.post(api, formdata)
        dispatch(getdata())
    } catch (error) {
        console.error(error);
    }
})
export const edituserrs = createAsyncThunk("todo/edituser", async (formdata: FormData, { dispatch }) => {
    try {
        await axios.put(api, formdata)
        dispatch(getdata())
    } catch (error) {
        console.error(error);
    }
})
export const info = createAsyncThunk(
    "todo/info",
    async (id: number) => {
        const { data } = await axios.get(`${api}/${id}`)
        return data.data
    }
)
export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {},
    extraReducers: (bulder) => {
        bulder.addCase(getdata.pending, (state, action) => {
            state.isloading = true
            state.iserror = false
        })
        bulder.addCase(getdata.fulfilled, (state, action) => {
            state.data = action.payload
            state.isloading = false
            state.iserror = false
        })
        bulder.addCase(getdata.rejected, (state, action) => {
            state.isloading = false
            state.iserror = true
        })
        bulder.addCase(info.fulfilled, (state, action) => {
            state.selected = action.payload
        })
    }
})

// Action creators are generated for each case reducer function
export const { } = todoSlice.actions

export default todoSlice.reducer