import { listQuestions } from "@/api/question.api";
import Button from "@/common/Button";
import { ROUTES } from "@/constant/routesPath";
import type { QuestionWithTags } from "@/types";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import socket from "@/socket";

const Questions = () => {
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

    socket.on("new-question", (newQuestion) => {
      setQuestions((prev) => [newQuestion, ...prev]);
    });

    return () => {
      socket.off("new-question");
    };
  }, []);

  return (
    <div className="p-6 font-sans bg-white min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-semibold text-green-700 tracking-tight">
          🌱 Newest Questions
        </h2>
        <Button
          className="bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg shadow transition"
          onClick={() => navigate(ROUTES.ASK_QUESTION.path)}
        >
          Ask Question
        </Button>
      </div>

      <ul className="space-y-6">
        {questions.map((q) => (
          <li
            key={q.id}
            className="p-5 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition bg-green-50 hover:bg-green-100/30"
          >
            <h3
              className="text-xl font-medium text-green-800 hover:underline cursor-pointer"
              onClick={() => handleQuestion(q.id)}
            >
              {q.title}
            </h3>
            <div
              className="text-sm text-gray-700 mt-2 leading-relaxed line-clamp-3"
              dangerouslySetInnerHTML={{ __html: q.description }}
            />
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              {Array.isArray(q.tags) &&
                q.tags.map((tag, index) => {
                  if (!tag || typeof tag.name !== "string") return null;
                  return (
                    <span
                      key={tag.id || index}
                      className="bg-emerald-100 text-emerald-700 text-xs px-3 py-1 rounded-full font-medium"
                    >
                      #{tag.name}
                    </span>
                  );
                })}
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Asked {moment(q.createdAt).fromNow()}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Questions;
