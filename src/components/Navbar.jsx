import React from "react";
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from "react-redux";
import { useState } from 'react';
import { logout } from '../UserActions';
import CategoryList from "./CategoryList";
const Navbar = () => {
    const username = useSelector((state) => state.user.username);
    const dispatch = useDispatch();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

    const handleUsernameClick = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleCategoryClick = () => {
        setCategoryDropdownOpen(!categoryDropdownOpen);
    };

    const handleLogout = () => {
        dispatch(logout());
        setDropdownOpen(false);
    };
  return (
    <nav className="nav">
      <ul className="ul">
        <li>
          <Link to={"/"}>Home</Link>
        </li>
        <li>
          <Link to={"/about"}>About</Link>
        </li>
        <li style={{position:"relative"}}>
          <span style={{ cursor: "pointer" }} onMouseOver={handleCategoryClick}>Category</span>
          {categoryDropdownOpen && (
            <div className="category-dropdown">
              <CategoryList />
            </div>
          )}
        </li>
        <li style={{ position: "relative" }}>
          {username ? (
            <>
              <span style={{ cursor: "pointer" ,color:"white",fontSize:"19px"}} onClick={handleUsernameClick}>
                {username}
              </span>
              {dropdownOpen && (
                <div className="Logout">
                  <button onClick={handleLogout}>Logout</button>
                </div>
              )}
            </>
          ) : (
            <Link to={"/login"}>Login</Link>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
