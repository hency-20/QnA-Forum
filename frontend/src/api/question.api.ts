import type {
  AskQuestionFormValues,
  QuestionResponse,
  QuestionWithTags,
} from "@/types";
import { getApi, postApi } from "./axios";
import type { AxiosResponse } from "axios";

export const addQuestion = async (
  payload: AskQuestionFormValues
): Promise<AskQuestionFormValues> => {
  const response: AxiosResponse<AskQuestionFormValues> =
    await postApi<AskQuestionFormValues>("/addquestion", payload, {
      withCredentials: true,
    });
  return response.data;
};

export const listQuestions = async () => {
  const response = await getApi<{ data: QuestionWithTags[] }>("/questions", {
    withCredentials: true,
  });
  // console.log(response.data);
  return response.data.data;
};

export const questionData = async (id: string) => {
  const response = await getApi<{ data: QuestionResponse }>(
    `/questions/${id}`,
    { withCredentials: true }
  );


  return response.data.data;
};
