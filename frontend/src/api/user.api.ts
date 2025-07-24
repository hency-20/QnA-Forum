
import type { AxiosResponse } from "axios";
import type { Login, LoginResponse, Signup } from "../types";
import {  postApi } from "./axios";

export const signupUser = async (payload: Signup): Promise<Signup> => {
  const response: AxiosResponse<Signup> = await postApi<Signup>("/signup", payload,  {withCredentials: true});
  return response.data;
};

export const loginUser = async (payload: Login): Promise<LoginResponse> => {
    const response: AxiosResponse<LoginResponse> = await postApi<LoginResponse>("/login", payload, {withCredentials: true})
    console.log(response.data,"in api");
    
    return response.data;
}

