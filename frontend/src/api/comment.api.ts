import type { AxiosResponse } from "axios";
import { postApi } from "./axios";

interface Comment {
  comment_id: string;
  comment_type: string;
  content: string;
}
export const postComment = async (payload: Comment): Promise<Comment> => {
  const response: AxiosResponse<Comment> = await postApi<Comment>(
    "/addcomment",
    payload,
    { withCredentials: true }
  );
  return response.data;
};
