import React from "react";
import Story from "../components/Story";
import Testinomial from "./Testinomial";
import StoryB from "./StoryB";
const CustomerStory = () => {
  return (
    <div className="container">
      <Story />
      <div className="flex flex-col lg:flex-row lg:gap-4">
        <Testinomial />
        <Testinomial />
        <Testinomial />
      </div>
      <StoryB />
    </div>
  );
};

export default CustomerStory;
