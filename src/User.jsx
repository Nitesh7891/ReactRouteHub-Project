import React from "react";
import { useParams } from "react-router-dom";



export default function User() {
const {userid}=useParams();
return(
    <div className="flex flex-col items-center justify-center h-xl bg-gray-500">
        <div className="text-xl text-white">user:{userid}</div>
    </div>
    
)

}