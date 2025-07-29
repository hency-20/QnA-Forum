import CommentList from "./CommentList";
import type { Answer } from "@/types";

interface Props {
  answers: Answer[];
}
const ListAnswer = ({ answers }: Props) => {
  return (
    <div>
      <div className="mt-6">
        <h2 className="text-xl font-semibold">Answers</h2>
        {answers.map((ans) => (
          <div key={ans.id} className="border-t mt-4 pt-2">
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
