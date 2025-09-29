import React from "react";
import Nav from "./Components/NavBar/Nav";
import Cards from "./Components/Cards/cards";
import { useState } from "react";
import Hero from "./Components/HeroSection/Hero";
import "./App.css";
const App = () => {
  const [area, setArea] = useState("Indian");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div>
      <Nav
        area={area}
        setArea={setArea}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
      <Hero />
      <Cards area={area} searchTerm={searchTerm} />
    </div>
  );
};

export default App;
