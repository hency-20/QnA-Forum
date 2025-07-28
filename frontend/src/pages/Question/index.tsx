import { listQuestions } from "@/api/question.api";
import Button from "@/common/Button";
import { ROUTES } from "@/constant/routesPath";
import type { QuestionWithTags } from "@/types";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";
const Questions = () => {
    const navigate = useNavigate();
  const [questions, setQuestions] = useState<QuestionWithTags[]>([]);
   
  
  function handleQuestion(id: string) {
    navigate(ROUTES.QUESTIONDATA.navigatePath(id));
  }
    useEffect(() => {
       listQuestions()
      .then((res) => {
          setQuestions(res)
      })
       .catch((err) => {
          console.error("Error loading questions:", err);
        });
  
    },[])

  return (
     <div className="p-4">
     
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Newest Questions</h2>
        <Button
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => navigate(ROUTES.ASK_QUESTION.path)}
        >
          Ask Question
        </Button>
       
      </div>

     
       <ul className="space-y-4">
                  {questions.map((q) => (
                    <li
                      key={q.id}
                      className="p-4 border rounded-lg shadow hover:bg-gray-50 transition duration-200"
                    >
                      <h3 className="text-lg font-semibold text-blue-600 hover:underline cursor-pointer" onClick={() => handleQuestion(q.id)}>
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
  );
};

export default Questions;
