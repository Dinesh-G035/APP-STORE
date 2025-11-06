import React from "react";
import { useNavigate } from "react-router-dom";

const CategoryList = () => {
  const navigate = useNavigate();
  return (
    <div>
      <ul className="category-list">
        <li
          onClick={() => {
            navigate("/category/games");
          }}
          style={{ marginTop: "-7px", padding: "-5px" }}
        >
          Games
        </li>
        <li
          onClick={() => {
            navigate("/category/learnings");
          }}
        >
          Learnings
        </li>
        <li
          onClick={() => {
            navigate("/category/movies");
          }}
        >
          Movies
        </li>
        <li
          onClick={() => {
            navigate("/category/songs");
          }}
        >
          Songs
        </li>
        <li
          onClick={() => {
            navigate("/category/fitness");
          }}
          style={{ marginBottom: "-9px" }}
        >
          Fitness
        </li>
      </ul>
    </div>
  );
};

export default CategoryList;
