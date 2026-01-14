import React from "react";
import { Link } from "react-router-dom";

const Headers = () => {
    
  return <div className="bg-emerald-900 flex justify-between p-8 items-center">
<div>
    <h2 className="text-2xl underline font-bold">Akhil-React</h2>
</div>

<div className="flex gap-10">
<Link className="text-2xl underline font-bold" to={"/"}>Home</Link>
<Link className="text-2xl underline font-bold" to={"/about"}>About</Link>
<Link className="text-2xl underline font-bold" to={"/contact"}>Contact</Link>
<Link className="text-2xl underline font-bold" to={"/products"}>products</Link>



</div>


  </div>;
};

export default Headers;
