import { listQuestions } from "@/api/question.api";
import Button from "@/common/Button";
import { ROUTES } from "@/constant/routesPath";
import type { QuestionWithTags } from "@/types";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import socket from "@/socket";

import {
  Lightbulb,
  MessageSquare,
  FileQuestion,
  PlusCircle,
} from "lucide-react";
import { useSelector } from "react-redux";
import { currentUser } from "@/redux/ducks/user";
import { getMyStates } from "@/api/user.api";

const Home = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<QuestionWithTags[]>([]);
  const [states, setStates] = useState({
    totalQuestions: 0,
  totalAnswers: 0,
  totalComments: 0,
  });

  const user = useSelector(currentUser);
  useEffect(() => {
    listQuestions()
      .then((res) => setQuestions(res))
      .catch((err) => console.error("Error loading questions:", err));

      getMyStates()
      .then((res) => setStates(res))
       .catch((err) => console.error("Error loading states:", err));

    socket.on("new-question", (newQuestion) => {
      setQuestions((prev) => [newQuestion, ...prev]);
    });

    return () => {
      socket.off("new-question");
    };
  }, []);

  return (
    <div className="space-y-8 px-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold  mb-1">
            🚀 Welcome back, {user.name}
          </h1>
          <p className="text-gray-500 text-sm">
            Here’s what’s happening today.
          </p>
        </div>
        <Button
          className="bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2 px-4 py-2 rounded-lg shadow"
          onClick={() => navigate(ROUTES.ASK_QUESTION.path)}
        >
          <PlusCircle className="w-4 h-4" />
          Ask Question
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white shadow hover:shadow-md transition text-center">
          <FileQuestion className="mx-auto mb-2 text-emerald-600" />
          <h3 className="text-sm text-gray-500">Total Questions</h3>
          <p className="text-2xl font-semibold text-gray-800">{states.totalQuestions}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white shadow hover:shadow-md transition text-center">
          <MessageSquare className="mx-auto mb-2 text-emerald-600" />
          <h3 className="text-sm text-gray-500">Total Answers</h3>
          <p className="text-2xl font-semibold text-gray-800">{states.totalAnswers}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white shadow hover:shadow-md transition text-center">
          <Lightbulb className="mx-auto mb-2 text-emerald-600" />
          <h3 className="text-sm text-gray-500">Total Comments</h3>
          <p className="text-2xl font-semibold text-gray-800">{states.totalComments}</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-emerald-900 mb-4">
          📚 Interesting Posts For You
        </h2>
        <ul className="space-y-4">
          {questions.map((q) => (
            <li
              key={q.id}
              className="p-5 bg-white rounded-xl shadow hover:shadow-md border transition"
            >
              <h3
                onClick={() => navigate(ROUTES.QUESTIONINFO.navigatePath(q.id))}
                className="text-lg font-medium text-emerald-700 hover:underline cursor-pointer"
              >
                {q.title}
              </h3>
              <div
                className="text-sm text-gray-600 mt-2 line-clamp-3"
                dangerouslySetInnerHTML={{ __html: q.description }}
              />
              <div className="flex gap-2 flex-wrap mt-3">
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
              <div className="text-xs text-gray-400 mt-2">
                Asked {moment(q.createdAt).fromNow()}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Home;
