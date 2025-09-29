import React from "react";
import "./nav.css";

const Nav = ({ setArea, searchTerm, setSearchTerm }) => {
  const SearchFood = (e) => {
    setSearchTerm(e.target.value);
  };
  return (
    <div className="main-div">
      <div className="NavBar">
        <div className="Logo">
            <img src="Hoomie.gif" alt="Hoomie" className="Hoomie" />
        </div>
        <div className="searchbar">
          <input
            type="text"
            placeholder="Search..."
            className="search"
            value={searchTerm}
            onChange={SearchFood}
          />
        </div>
        <div className="Options">
          <button className="btn">Home</button>
          <button className="btn">Category</button>
          <button className="btn">About</button>
          <button className="btn">SignIn</button>
        </div>
        <hr />
      </div>
      <div className="navTwo"></div>
      <button className="btnOne" onClick={() => setArea("American")}>
        American
      </button>
      <button className="btnOne" onClick={() => setArea("British")}>
        British
      </button>
      <button className="btnOne" onClick={() => setArea("Canadian")}>
        Canadian
      </button>
      <button className="btnOne" onClick={() => setArea("Chinese")}>
        Chinese
      </button>
      <button className="btnOne" onClick={() => setArea("Croatian")}>
        Croatian
      </button>
      <button className="btnOne" onClick={() => setArea("Dutch")}>
        Dutch
      </button>
      <button className="btnOne" onClick={() => setArea("Egyptian")}>
        Egyptian
      </button>
      <button className="btnOne" onClick={() => setArea("French")}>
        French
      </button>
      <button className="btnOne" onClick={() => setArea("Indian")}>
        Indian
      </button>
      <button className="btnOne" onClick={() => setArea("Irish")}>
        Irish
      </button>
      <button className="btnOne" onClick={() => setArea("Italian")}>
        Italian
      </button>
      <button className="btnOne" onClick={() => setArea("Jamaican")}>
        Jamaican
      </button>
      <button className="btnOne" onClick={() => setArea("Japanese")}>
        Japanese
      </button>
      <button className="btnOne" onClick={() => setArea("Kenyan")}>
        Kenyan
      </button>
      <button className="btnOne" onClick={() => setArea("Malaysian")}>
        Malaysian
      </button>
      <button className="btnOne" onClick={() => setArea("Mexican")}>
        Mexican
      </button>
      <button className="btnOne" onClick={() => setArea("Moroccan")}>
        Moroccan
      </button>
      <button className="btnOne" onClick={() => setArea("Polish")}>
        Polish
      </button>
      <button className="btnOne" onClick={() => setArea("Portuguese")}>
        Portuguese
      </button>
      <button className="btnOne" onClick={() => setArea("Russian")}>
        Russian
      </button>
      <button className="btnOne" onClick={() => setArea("Spanish")}>
        Spanish
      </button>
      <button className="btnOne" onClick={() => setArea("Thai")}>
        Thai
      </button>
      <button className="btnOne" onClick={() => setArea("Tunisian")}>
        Tunisian
      </button>
      <button className="btnOne" onClick={() => setArea("Turkish")}>
        Turkish
      </button>
      <button className="btnOne" onClick={() => setArea("Vietnamese")}>
        Vietnamese
      </button>
      <hr />
    </div>
  );
};

export default Nav;
