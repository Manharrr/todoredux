// import { createSlice } from "@reduxjs/toolkit";

// const todoSlice = createSlice({
//   name: "todo",
//   initialState: {
//     todos: []
//   },
//   reducers: {
//     addTodo: (state, action) => {
//       state.todos.push({
//         id: Date.now(),
//         text: action.payload,
//         completed: false
//       });
//     },
//     toggleTodo: (state, action) => {
//       const todo = state.todos.find(t => t.id === action.payload);
//       if (todo) {
//         todo.completed = !todo.completed;
//       }
//     },
//     deleteTodo: (state, action) => {
//       state.todos = state.todos.filter(t => t.id !== action.payload);
//     }
//   }
// });

// export const { addTodo, toggleTodo, deleteTodo } = todoSlice.actions;
// export default todoSlice.reducer;
import {createSlice} from "@reduxjs/toolkit";

const todoSlice=createSlice({
    name:"todo",
    initialState:{
        items:[]
    },

    reducers:{
        addTodo:(state,action)=>{
            state.items.push({
                id:Date.now(),
                text:action.payload,
            })
        },
        deleteTodo:(state,action)=>{
            state.items=state.items.filter(
                todo=>todo.id!==action.payload
            )
        },
        editTodo:(state,action)=>{
          const {id,newText} =action.payload
          const todo=state.items.find(todo=>todo.id===id)
            if(todo){
                todo.text=newText;
            }
        }
    }
});


export const {
    addTodo,
    deleteTodo,
    editTodo
 }= todoSlice.actions;
export default todoSlice.reducer;