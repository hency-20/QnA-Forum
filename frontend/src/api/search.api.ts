import type { QuestionWithTags } from "@/types"
import { getApi } from "./axios"

export const search = async(query: string) => {
    const response = await getApi<{data: QuestionWithTags[]}>(`/search?q=${query}`, {
    withCredentials: true,
  });
   return response.data.data;
}