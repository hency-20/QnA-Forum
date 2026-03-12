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
     <div className="mt-10">
      <h2 className="text-2xl font-bold text-emerald-700 mb-6">Answers</h2>

      {answers.map((ans) => (
        <div
          key={ans.id}
          className="border border-emerald-200 bg-emerald-50/50 rounded-xl p-5 mb-6 shadow-sm transition hover:shadow-md"
        >
          <div className="flex items-start gap-4">
            <VoteButton
              upVote={ans.upvotes}
              downVote={ans.downvotes}
              currentVote={ans.current_vote}
              onVote={(type) => onVote(ans.id, "answer", type)}
            />

            <div className="flex-1">
              <div
                className="prose prose-sm max-w-none text-gray-800"
                dangerouslySetInnerHTML={{ __html: ans.content }}
              />
              <div className="text-sm text-emerald-600 mt-3 font-medium">
                — by {ans.user.name}
              </div>
              <CommentList
                parentType="answer"
                parentId={ans.id}
                comments={ans.comments}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListAnswer;
