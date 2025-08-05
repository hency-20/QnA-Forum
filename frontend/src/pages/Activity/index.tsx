import { closeQuestion, getMyQuestions, type MyQuestion } from "@/api/user.api";
import Button from "@/common/Button";
import { showError, showSuccess } from "@/utils/toast.util";
import React, { useEffect, useState } from "react";

const Activity = () => {
  const [questions, setQuestions] = useState<MyQuestion[]>([]);
  const [closingId, setClosingId] = useState("");

  const fetchQuestions = async () => {
    try {
      const data = await getMyQuestions();
      setQuestions(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleClose = async (id: string) => {
    try {
      setClosingId(id);
      await closeQuestion(id);
      showSuccess("Question closed succesfully")
    } catch (err) {
      console.error(err);
      showError("Error in close question")
    }
  };
  useEffect(() => {
    fetchQuestions();
  }, []);
  return (
    <div>
      {questions.map((q) => (
        <div key={q.id} className="mb-4 border p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold text-lg">{q.title}</h3>
          {!q.is_closed ? (
            <Button
              onClick={() => handleClose(q.id)}
              className="mt-2 px-4 py-1.5 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition"
              disabled={closingId === q.id}
            >
              Close Question
            </Button>
          ) : (
            <p className="text-sm text-gray-500 mt-2">Already Closed</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default Activity;
