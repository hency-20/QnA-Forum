import { postApi } from "./axios";

interface Answer {
  question_id: string;
  content: string;
}
export const postAnswer = async (payload: Answer) => {
    return await postApi<Answer>("/addanswer", payload,{ withCredentials: true });
};

