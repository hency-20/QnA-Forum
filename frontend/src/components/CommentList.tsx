import React from "react";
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

     const onSubmit = (data: Comment) => {
         const payload = {
      content: data.content,
      comment_type: parentType,
      question_id: parentType === "question" ? parentId : null,
      answer_id: parentType === "answer" ? parentId : null,
    };
    console.log(payload);
    
    reset();
     }
  return (
     <div className="mt-2 pl-4 border-l">
      {comments.map((c) => (
        <div key={c.id} className="text-sm text-gray-600">{c.content}</div>
      ))}

   
      <form onSubmit={handleSubmit(onSubmit)} className="mt-2">
        <input
          {...register("content", { required: true })}
          type="text"
          className="border px-2 py-1 w-full"
          placeholder="Add a comment..."
        />
        <button type="submit" className="text-blue-500 text-sm mt-1">Post</button>
      </form>
    </div>
  );
};

export default CommentList;
