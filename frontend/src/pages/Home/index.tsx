import { listQuestions } from "@/api/question.api";
import Button from "@/common/Button";
import { ROUTES } from "@/constant/routesPath";
import type { QuestionWithTags } from "@/types";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";
const Home = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<QuestionWithTags[]>([]);
  function handleQuestion(id: string) {
    navigate(ROUTES.QUESTIONINFO.navigatePath(id));
  }

  useEffect(() => {
    listQuestions()
      .then((res) => {
        setQuestions(res);
      })
      .catch((err) => {
        console.error("Error loading questions:", err);
      });
  }, []);
  return (
    <div className="space-y-6">
      <div className="flex justify-between ">
        <div className=" text-2xl font-semibold text-gray-800">
          👋 Welcome back, user
          <p className="text-base text-gray-500 mt-1">
            Here’s what’s happening today.
          </p>
        </div>
        <div className="">
          {" "}
          <Button
            className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
            onClick={() => navigate(ROUTES.ASK_QUESTION.path)}
          >
            Ask Question
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 rounded-xl shadow bg-white text-center">
          <h3 className="text-sm text-gray-500">Total Questions</h3>
          <p className="text-xl font-bold"></p>
        </div>
        <div className="p-4 rounded-xl shadow bg-white text-center">
          <h3 className="text-sm text-gray-500">Total Answers</h3>
          <p className="text-xl font-bold"></p>
        </div>
        <div className="p-4 rounded-xl shadow bg-white text-center">
          <h3 className="text-sm text-gray-500">Total Comments</h3>
          <p className="text-xl font-bold"></p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-medium mb-2">Interesting posts for you</h2>
        <div className="space-y-3">
          <ul className="space-y-4">
            {questions.map((q) => (
              <li
                key={q.id}
                className="p-4 border rounded-lg shadow hover:bg-gray-50 transition duration-200"
              >
                <h3
                  className="text-lg font-semibold text-blue-600 hover:underline cursor-pointer"
                  onClick={() => handleQuestion(q.id)}
                >
                  {q.title}
                </h3>
                <div
                  className="text-sm text-gray-500 mt-2"
                  dangerouslySetInnerHTML={{ __html: q.description }}
                />
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  {q.tags.map((tag) => (
                    <span
                      key={tag.id}
                      className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full"
                    >
                      {tag.name}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Asked: {moment(q.createdAt).fromNow()}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
