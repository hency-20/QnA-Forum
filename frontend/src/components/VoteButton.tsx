import Button from "@/common/Button";
import React from "react";
import { LuArrowBigUp, LuArrowBigDown } from "react-icons/lu";

interface VoteProps {
  upVote: number;
  downVote: number;
  currentVote: "up" | "down" | "null";
  onVote: (type: "up" | "down") => void;
}

const VoteButton = ({ upVote, downVote, currentVote, onVote }: VoteProps) => {
  return (
    <div>
      <Button
        className={`text-sm ${
          currentVote === "up" ? "text-blue-600" : "text-gray-500"
        }`}
        name="up"
        onClick={() => onVote("up")}
      >
  
        <LuArrowBigUp />
      </Button>

      <div className="font-medium text-sm">{upVote}</div>

      <Button
        className={`text-sm ${
          currentVote === "down" ? "text-red-600" : "text-gray-500"
        }`}
        name="down"
        onClick={() => onVote("down")}
      >
      
        <LuArrowBigDown />
      </Button>
      <div className="font-medium text-sm">{downVote}</div>
    </div>
  );
};

export default VoteButton;
