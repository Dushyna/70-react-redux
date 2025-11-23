import { createAppSlice } from "store/createAppSlice";
import { adviceRandomizerState } from "./types";
import axios from "axios";

const adviceRandomizerinitialState: adviceRandomizerState={
    data: [],
    error:undefined,
    status:"default"
}

export const adviceRandomizerSlice=createAppSlice({
  name:"ADVICE_RANDOMIZER" ,
  initialState: adviceRandomizerinitialState,
  reducers: create =>({
    getAdvice: create.asyncThunk(
        async (_arg, thunkApi)=>{
            try{
               const result= await axios.get(`https://api.adviceslip.com/advice`,) 
                return  result.data.slip.advice
            }catch(error:any){
                return thunkApi.rejectWithValue(error.message)
            }
        },
       {
        pending:(state:adviceRandomizerState)=>{
            state.status="loading"
            state.error="undefined"
        },
        fulfilled:(state:adviceRandomizerState,action:any)=>{
            state.data=[action.payload, ...state.data]
            state.status='success'
        },
        rejected: (state:adviceRandomizerState,action:any)=>{
            state.error=action.payload
            state.status='error'
        },

       } ,
    ),
    deleteAdvice: create.reducer((state:adviceRandomizerState)=>{state.data=[]}),

  }),
  selectors:{
  adviceData: (state:adviceRandomizerState)=>state
  } 
 
})

export const adviceRandomizerActions=adviceRandomizerSlice.actions
export const adviceRandomizerSelectors=adviceRandomizerSlice.selectors