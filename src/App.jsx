import { FiMenu } from "react-icons/fi";
import "./App.css";
import { useState } from "react";
import { IoMdArrowDropleft, IoMdArrowDropright } from "react-icons/io";
import { NavLink } from "react-router-dom";

const App = () => {
  const [Toggle, SetToggle] = useState(true);

  return (
    <div className={`sidebar ${Toggle ? "open" : "close"}`}>
      <div className="top_side">
        <h4>{Toggle ? "WEBSITE" : ""}</h4>

        <button onClick={() => SetToggle(!Toggle)}>
          {Toggle ? (
            <IoMdArrowDropright size={"20px"} />
          ) : (
            <IoMdArrowDropleft size={"20px"} />
          )}
        </button>
      </div>

      <ul>
        <li>
          <NavLink to={"/"}>Home</NavLink>
        </li>
        <li>
          <NavLink to={"/about"}>About</NavLink>
        </li>
        <li>
          <NavLink to={"/contact"}>Contact</NavLink>
        </li>
        <li>
          <NavLink to={"/portfolio"}>Portfolio</NavLink>
        </li>
      </ul>
    </div>
  );
};

export default App;
