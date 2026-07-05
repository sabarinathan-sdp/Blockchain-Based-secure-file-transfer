import React, { useEffect, useState, useContext } from "react";
import Style from "../styles/home.module.css";
const Home = () => {
    return (
    <div className = {Style.Home}>
      <div className={Style.Home_box}>      
        <div className={Style.title_box}>
          <p>finial year project</p>
        </div>
        <div className={Style.Home_info}>
          <h1>What is Blockchain</h1>
        </div> 
        <div className={Style.Home_info_2}>
          <h1>element using</h1>
        </div>
      </div>
    </div>
  );
};

export default Home;
