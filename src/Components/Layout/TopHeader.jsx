import React, { useEffect, useState } from "react";
import NepaliDate from "nepali-date";
import ad1 from "../../assets/ad2.gif";
import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

const TopHeader = () => {
  return (
    <header className="w-full bg-white border-b hidden md:flex">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between gap-135 px-4 py-3">
        {/* Left: Logo + Date */}
        <div>
          <Link to="/">
            <img src= 
              {logo} 
              alt="स्याङ्जा दैनिक" 
              className="multiply-blend w-50 object-contain"></img>
          </Link>
        </div>

        {/* Right: Top Banner Ad */}
        <div className="flex-shrink-0">
          <img
            src={ad1}
            alt="Top Advertisement"
            className="h-12 md:h-16 object-contain"
          />
        </div>
      </div>
    </header>
  );
};

export default TopHeader;
