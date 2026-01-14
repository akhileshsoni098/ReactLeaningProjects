import React from "react";
import { Route, Routes } from "react-router-dom";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Headers from "./components/Headers";

const App = () => {
  return (
    <div>
      <Headers/>
      
      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contacts />} />
            <Route path="/products" element={<Products />} />

      </Routes>
    </div>
  );
};

export default App;
