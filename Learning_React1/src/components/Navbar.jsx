import React from "react";
import Menubar from "./Menubar";

const Navbar = () => {
  return (
    <nav className="flex py-5 px-10 items-center justify-between bg-emerald-950">
      <h2 className="text-2xl">Akhil-Brand</h2>
      <Menubar />
    </nav>
  );
};

export default Navbar;
