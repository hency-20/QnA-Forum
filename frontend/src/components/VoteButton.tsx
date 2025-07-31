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
       <div className="flex flex-col items-center bg-white border border-gray-200 rounded-lg p-3 shadow w-16 text-sm">
      <Button
        className={`p-1.5 rounded-full hover:bg-emerald-100 transition ${
          currentVote === "up" ? "text-emerald-600" : "text-gray-400"
        }`}
        name="up"
        onClick={() => onVote("up")}
      >
        <LuArrowBigUp size={22} />
      </Button>

      <span className="font-semibold text-emerald-700 mt-1">{upVote}</span>

      <Button
        className={`p-1.5 rounded-full hover:bg-red-100 transition ${
          currentVote === "down" ? "text-red-600" : "text-gray-400"
        }`}
        name="down"
        onClick={() => onVote("down")}
      >
        <LuArrowBigDown size={22} />
      </Button>

      <span className="font-semibold text-red-600 mt-1">{downVote}</span>
    </div>
  );
};

export default VoteButton;
