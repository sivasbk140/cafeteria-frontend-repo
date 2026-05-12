import SideBar from "./components/SideBar.jsx";
import { Routes, Route } from "react-router-dom";


export default function  Customer() {
  return(
   <div>
    <h3> welcome to breeze </h3>

     <Routes>
     <Route path="/" element ={<SideBar />}/>
     </Routes>
  </div>
  );

}