import React from "react";
import Style from "./Error.module.css";

const Error = ({ error }) => {
  return (
    <div className={Style.Error}>
      <h1>Please Fix This Error & Reload Browser</h1>
    {error}
    </div>
  );
};

export default Error;
