import Button from "@/common/Button";
import React from "react";

const VoteButton = () => {
  const handleVote = () => {};
  return (
    <div>
      <Button name="up" onClick={() => handleVote()}>Up</Button>

      <div className="font-medium text-sm">1</div>

      <Button name="down" onClick={() => handleVote()}>Down</Button>
    </div>
  );
};

export default VoteButton;
