// import './App.css';
// import { Provider } from 'react-redux';
// import { store } from './Store';
// import Button from './components/Button';
// import TodoList from './components/TodoList';

// function App() {
//   return (
//     <Provider store={store}>
//       <div className="App">
//         <h1>Hello Sir!</h1>
//         <Button />
//         {/* <TodoList /> */}
//        </div>
//     </Provider>
    
//   );
// }

// export default App;

import React,{useEffect, useState} from "react";

function App() {
  const [imgdata,setimgdata]=useState("");
 async function getdata(){
  let obj={
    name:"sabari",
    age:19,
  }
  const res= await fetch("https://api.thecatapi.com/v1/images/search");
  const data= await res.json();
  console.log(data[0].url);
  setimgdata(data[0].url);
  
 }
 useEffect(()=>{
  getdata();
 },[])
  return (
    <div>
           <img src={imgdata} alt="catimage"/>
    </div>
  )
}

export default App