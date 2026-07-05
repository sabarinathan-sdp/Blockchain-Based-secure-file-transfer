import React from "react";
import Image from "next/image";

//INTERNAL IMPORT
import Style from "./Loader.module.css";
import images from "../../assets";

const Loader = () => {
  return (
          <div >
        <Image src={images.loader} alt="loader" width={80} height={80} />
      </div>
    
  );
};

export default Loader;
