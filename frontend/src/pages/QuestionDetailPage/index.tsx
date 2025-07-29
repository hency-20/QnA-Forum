import { questionData } from "@/api/question.api";
import AnswerForm from "@/components/AnswerForm";
import CommentList from "@/components/CommentList";
import ListAnswer from "@/components/ListAnswer";
import type { QuestionResponse } from "@/types";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const QuestionDetailPage = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState<QuestionResponse | null>(null);

  useEffect(() => {
    if (!id) return;
    questionData(id)
      .then((res) => setQuestion(res))
      .catch(console.error);
  }, [id]);
  console.log(question);
  
  if (!question) return <p>Loading...</p>;
  return (
    <>
      <h1 className="text-2xl font-bold">{question.title}</h1>

      <div
        className="text-sm text-gray-500 mt-2"
        dangerouslySetInnerHTML={{ __html: question.description }}
      />
      <div className="flex gap-2 mt-2">
        {question.tags.map((tag) => (
          <span key={tag.id} className="text-sm bg-blue-100 px-2 py-1 rounded">
            {tag.name}
          </span>
        ))}
      </div>

      <CommentList
        parentType="question"
        parentId={question.id}
        comments={question.comments}
      />

      <ListAnswer answers={question.answers} />
      <AnswerForm question_id={question.id} is_closed={question.is_closed} />
    </>
  );
};

export default QuestionDetailPage;
