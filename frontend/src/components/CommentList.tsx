import { postComment } from "@/api/comment.api";
import Button from "@/common/Button";
import Input from "@/common/Input";
import { useForm } from "react-hook-form";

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
    <div className="mt-2 pl-4 border-l">
      {comments.map((c) => (
        <div key={c.id} className="text-sm text-gray-600">
          {c.content}
        </div>
      ))}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-2">
        <Input
          name="content"
          register={register}
          type="text"
          className="border px-2 py-1 w-full"
          placeholder="Add a comment..."
        />

        <Button type="submit" className="text-blue-500 text-sm mt-1">
          Post
        </Button>
      </form>
    </div>
  );
};

export default CommentList;
