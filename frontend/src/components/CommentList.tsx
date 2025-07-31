import { postComment } from "@/api/comment.api";
import Button from "@/common/Button";
import Input from "@/common/Input";
import { useForm } from "react-hook-form";
import clsx from "clsx";
interface Comment {
  id: string;
  content: string;
}

interface Props {
  parentType: "question" | "answer";
  parentId: string;
  comments: Comment[];
}
const CommentList = ({ parentType, parentId, comments }: Props) => {
  const { register, handleSubmit, reset } = useForm<Comment>();

  const onSubmit = async (data: Comment) => {
    const payload = {
      content: data.content,
      comment_type: parentType,
      comment_id: parentId,
    };
    console.log(payload);
    await postComment(payload);

    reset();
  };
  return (
    <div className="mt-4 pl-4 border-l-2 border-emerald-300">
      <div className="space-y-2 mb-3">
        {comments.map((c) => (
          <div
            key={c.id}
            className="bg-emerald-100 text-emerald-800 text-sm px-3 py-2 rounded-md shadow-sm"
          >
            {c.content}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <Input
          name="content"
          register={register}
          type="text"
          className={clsx(
            "border border-emerald-400 focus:border-emerald-600",
            "px-3 py-2 rounded-md shadow-sm w-full focus:outline-none"
          )}
          placeholder="Add a comment..."
        />

        <Button
          type="submit"
          className="self-start px-4 py-1 text-sm bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-all duration-200"
        >
          Post
        </Button>
      </form>
    </div>
  );
};

export default CommentList;
