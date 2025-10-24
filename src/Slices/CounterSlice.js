// import { createSlice } from "@reduxjs/toolkit";

// let initialValues={
//     count:0
// }

// const counterSlice =createSlice({
//     name:"counter",
//     initialState:initialValues,
//     // reducers
//     reducers:{
//         // action 
//         increment :(state)=>{
//             state.count=state.count+1
//         },
//         decrement : (state)=>{
//             state.count=state.count-1
//         },
//         setCount :(state,action)=>{
//             state.count=action.payload
//         }
//     }
// })

// export const {increment,decrement,setCount} = counterSlice.actions

// export default counterSlice.reducer

// CounterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "todos",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, completed: false });
    },
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action) => {
      return state.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTodo, toggleTodo, deleteTodo } = counterSlice.actions;
export default counterSlice.reducer;


