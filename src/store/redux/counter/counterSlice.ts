import { PayloadAction } from "@reduxjs/toolkit";
import { createAppSlice } from "store/createAppSlice";
import type {CounterStateSlice} from "store/redux/counter/types.ts"

const counterInitialState:CounterStateSlice ={
    count:0,
}

export const counterSlice=createAppSlice({
  name:'COUNTER',
  initialState: counterInitialState,
  reducers: create =>({
    // plus: create.reducer((state:CounterStateSlice)=>{state.count=state.count +1}),
    // minus: create.reducer((state:CounterStateSlice)=>{state.count=state.count -1}),
  plus: create.reducer((state:CounterStateSlice,action:PayloadAction<number>)=>{state.count=state.count +action.payload}),
    minus: create.reducer((state:CounterStateSlice,action:PayloadAction<number>)=>{state.count=state.count -action.payload}),


}),
selectors:{
    counterValue:(state:CounterStateSlice)=>state.count
}

})

export const counterActions=counterSlice.actions;
export const counterSelector=counterSlice.selectors;
