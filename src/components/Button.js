// import React from 'react'
// import { useSelector,useDispatch } from 'react-redux'
// import { increment,decrement, setCount } from '../Slices/CounterSlice'

// function Button() {
//     const dispatch=useDispatch();
//     const count=useSelector((state)=>{
//         return state.counter.count
//     })
//   return (
//     <div>
//         <h2>Count: {count}</h2>
//         <button onClick={()=>{
//             dispatch(increment());
//         }}>Increment</button>
//         <button onClick={()=>{
//             if(count>0){
//                 dispatch(decrement())
//             }
            
//         }}>decrement</button>
//         <br />
//         <button onClick={()=>{
//             dispatch(setCount(0))
//         }}>RESET</button>
//     </div>
//   )
// }

// export default Button
// import React, { use, useEffect } from 'react'

// function Button() {
//     async function getData(){
//         try{
//             let obj={
//                 name:"sabari",
//                 age:19, 
//                 city:"coimbatore"
//             }
//             const response=await fetch('https://jsonplaceholder.typicode.com/users',{
//                 method:"POST",
//                 // headers:{},
//                 body:JSON.stringify(obj)
//             }
                
//             );
//             // GET
//             // POST
//             // PUT
//             // PATCH    
//             // DELETE
//             const data=await response.json();
//             console.log(data);
//         }catch(error){
//             console.log("Error fetching data:",error);
//         }
//     }

//     async function getwithaxios(){
//         try{
//             let obj={
//                 name:"sabari",
//                 age:19, 
//                 city:"coimbatore"
//             }
//             const res=await axios.post('https://jsonplaceholder.typicode.com/users',obj)
//             console.log(res.data);
//     }catch(error){
//         console.log("Error fetching data with axios:",error);
//     }
//     useEffect(()=>{
//         getData();
//     },[])
//   return (
//     <div>
        
//     </div>
//   )
// }

// export default Button