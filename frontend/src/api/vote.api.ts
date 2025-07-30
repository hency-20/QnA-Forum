import type { AxiosResponse } from "axios";
import { postApi } from "./axios";

interface Vote{
    votable_id: string;
    votable_type: "question" | "answer";
    vote_type: "up" | "down";
}

export const createVote = async(payload: Vote):Promise<Vote> => {
    const response: AxiosResponse<Vote> = await postApi<Vote>(
        "/vote",
        payload,
        { withCredentials: true }
      );
      return response.data;
}