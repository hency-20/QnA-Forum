import type { AxiosResponse } from "axios";
import { getApi, patchApi, putApi } from "./axios";
import type { Profile } from "@/types";

interface ProfileU {
  bio: string;
  img_url: string;
}
interface UserProfile {
  user_id: string;
  name: string;
  profile: ProfileU;
}   
export interface MyQuestion {
  id: string;
  user_id: string;
  title: string;
  description: string;
  is_closed: boolean;
  createdAt: string;
}

export interface State{
   totalQuestions: number,
  totalAnswers: number,
  totalComments: number,
}

export const getUser = async () => {
  const response = await getApi<{ data: UserProfile }>("/profile", {
    withCredentials: true,
  });

  return response.data;
};

export const postUser = async (payload: FormData): Promise<Profile> => {
  console.log(payload, "my dataa");

  const response: AxiosResponse<Profile> = await putApi<Profile>(
    "/edit",
    payload,
    {
      withCredentials: true,
    }
  );

  return response.data;
};

export const getMyQuestions = async () => {
  const response = await getApi<{ data: MyQuestion[] }>("/my-questions", {
    withCredentials: true,
  });

  console.log(response.data, "my questions");

  return response.data.data;
};

export const closeQuestion = async (id: string) => {
return patchApi(`/close/${id}`, null, {
    withCredentials: true,
  });
}

export const getMyStates = async() =>{
  const response = await getApi<{data: State}>("/states", {
    withCredentials: true
  })

  
  console.log(response.data, "states");
  return response.data.data;
  
}