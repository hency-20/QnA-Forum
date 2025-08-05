import { questionData } from "@/api/question.api";
import { createVote } from "@/api/vote.api";
import AnswerForm from "@/components/AnswerForm";
import CommentList from "@/components/CommentList";
import ListAnswer from "@/components/ListAnswer";
import VoteButton from "@/components/VoteButton";
import socket from "@/socket";
import type { QuestionResponse } from "@/types";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const QuestionDetailPage = () => {
  const { id } = useParams();
  const [question, setQuestion] = useState<QuestionResponse | null>(null);

  const handleVote = async (
    targetId: string,
    targetType: "question" | "answer",
    voteType: "up" | "down"
  ) => {
    await createVote({
      votable_id: targetId,
      votable_type: targetType,
      vote_type: voteType,
    });
  };

  useEffect(() => {
    if (!id) return;
    socket.emit("join-room", `question-${id}`);
    questionData(id)
      .then((res) => {setQuestion(res);

          res.answers.forEach((ans) => {
        socket.emit("join-room", `answer-${ans.id}`);
      });
      })
      .catch(console.error);

    socket.on("new-answer", (newAnswer) => {
      setQuestion((prev) =>
        prev ? { ...prev, answers: [...prev.answers, newAnswer] } : prev
      );
    });

      socket.on("new-comment", (comment) => {
    setQuestion((prev) => {
      if (!prev) return prev;

      if (comment.comment_type === "question" && comment.comment_id === prev.id) {
        return {
          ...prev,
          comments: [...prev.comments, comment],
        };
      }

      if (comment.comment_type === "answer") {
        const updatedAnswers = prev.answers.map((ans) =>
          ans.id === comment.comment_id
            ? { ...ans, comments: [...ans.comments, comment] }
            : ans
        );

        return { ...prev, answers: updatedAnswers };
      }

      return prev;
    });
  });

    socket.on("vote-update", (voteData) => {
    setQuestion((prev) => {
      if (!prev) return prev;

      if (voteData.votable_type === "question" && voteData.id === prev.id) {
        return {
          ...prev,
          upvotes: voteData.upvotes,
          downvotes: voteData.downvotes,
          current_vote: voteData.current_vote,
        };
      }

      if (voteData.votable_type === "answer") {
        const updatedAnswers = prev.answers.map((ans) =>
          ans.id === voteData.id
            ? {
                ...ans,
                upvotes: voteData.upvotes,
                downvotes: voteData.downvotes,
                current_vote: voteData.current_vote,
              }
            : ans
        );

        return { ...prev, answers: updatedAnswers };
      }

      return prev;
    });
  });

    return () => {
      socket.emit("leave-room", `question-${id}`);
      socket.off("new-answer");
      socket.off("new-comment"); 
      socket.off("vote-update"); 
    };
  }, [id]);

  if (!question) return <p>Loading...</p>;
  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-6 font-[Inter]">
        <div className="bg-white shadow-md rounded-xl p-6 border border-green-200">
          <div className="flex gap-4">
            <div>
              <VoteButton
                upVote={question.upvotes}
                downVote={question.downvotes}
                currentVote={question.current_vote}
                onVote={(type) => handleVote(question.id, "question", type)}
              />
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-semibold text-green-700 mb-2">
                {question.title}
              </h1>

              <div
                className="text-gray-700 text-base leading-relaxed mb-4"
                dangerouslySetInnerHTML={{ __html: question.description }}
              />

              <div className="flex flex-wrap gap-2 mb-4">
                {question.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="text-sm font-medium px-3 py-1 bg-green-100 text-green-800 rounded-full"
                  >
                    #{tag.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <CommentList
            parentType="question"
            parentId={question.id}
            comments={question.comments}
          />
        </div>

        <div className="mt-6">
          <ListAnswer answers={question.answers} onVote={handleVote} />
        </div>

        <div className="mt-6 bg-white border border-green-200 rounded-xl shadow-md p-6">
          <AnswerForm
            question_id={question.id}
            is_closed={question.is_closed}
          />
        </div>
      </div>
    </>
  );
};

export default QuestionDetailPage;
