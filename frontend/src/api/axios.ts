import axios, { type AxiosRequestConfig, type AxiosResponse } from "axios";

axios.defaults.baseURL = import.meta.env.VITE_API_URL;

export const getApi = <T>(url: string, config?: AxiosRequestConfig) =>
  axios.get<T>(url, config);


// export const postApi = <T, D = unknown>(
//   url: string,
//   data?: D,
//   config?: AxiosRequestConfig
// ) => axios.post<T, D>(url, data, config);

export const postApi = <T, D = unknown>(
  url: string,
  data?: D,
  config?: AxiosRequestConfig
): Promise<AxiosResponse<T>> => {
  return axios.post<T, AxiosResponse<T>>(url, data, config);
};

export const deleteApi = <T>(url: string, config?: AxiosRequestConfig) =>
  axios.delete<T>(url, config);

export const putApi = <T, D = unknown>(
  url: string,
  data?: D,
  config?: AxiosRequestConfig
) => axios.put<T>(url, data, config);
