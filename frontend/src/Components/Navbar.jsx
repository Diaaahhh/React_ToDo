import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-amber-600 py-1.5 px-1.5 flex justify-between">
      <div className="logo">
        <span className="font-bold ">iTask</span>
      </div>
      <div className="menu">
        <ul className="flex gap-8 ">
          <li className="cursor-pointer hover:font-semibold">Home</li>
          <li className="cursor-pointer hover:font-semibold">Your Tasks</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
