import CommentList from "./CommentList";
import type { Answer } from "@/types";
import VoteButton from "./VoteButton";

interface Props {
  answers: Answer[];
  onVote: (
    targetId: string,
    targetType: "question" | "answer",
    voteType: "up" | "down"
  ) => void;
}
const ListAnswer = ({ answers, onVote }: Props) => {
  return (
    <div>
      <div className="mt-6">
        <h2 className="text-xl font-semibold">Answers</h2>
        {answers.map((ans) => (
          <div key={ans.id} className="border-t mt-4 pt-2">
            <VoteButton
              upVote={ans.upvotes}
              downVote={ans.downvotes}
              currentVote={ans.current_vote}
              onVote={(type) => onVote(ans.id, "answer", type)}
            />

            <div
              className="text-sm text-gray-500 mt-2"
              dangerouslySetInnerHTML={{ __html: ans.content }}
            />
            <div className="text-sm text-gray-600">- by {ans.user.name}</div>

            <CommentList
              parentType="answer"
              parentId={ans.id}
              comments={ans.comments}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListAnswer;
