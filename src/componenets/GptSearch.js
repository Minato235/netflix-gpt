import React from "react";
import GptSearchBar from "./GptSearchBar";
import { loginBg } from "../util/constants";

const GptSearch = () => {
  return (
    <div className="relative min-h-screen">
      <img
        src={loginBg}
        alt=""
        className="fixed inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="fixed inset-0 -z-10 bg-black/70" />
      <GptSearchBar />
    </div>
  );
};

export default GptSearch;
