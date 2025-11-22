//utils/ApiFunction/ApiGenericFunction

import Cookies from "js-cookie";

import axios, { AxiosRequestHeaders, AxiosResponse } from "axios";

// ✅ Define a generic API Response type
export interface ApiResponse<T = any> {
  data: T;
  message?: string;
}

// ✅ Helper function to get the token
const getAuthToken = (): string | null => {
  const userCookie = Cookies.get("user");
  try {
    return userCookie ? JSON.parse(userCookie)?.token || null : null;
  } catch {
    return null;
  }
};
// ✅ Generic GET Request
export async function getRequest<T = any>(
  url: string,
  headers: Record<string, string> = {}
): Promise<T> {
  try {
    const response: AxiosResponse<T> = await axios.get(url, {
      withCredentials: false,
      headers: { ...headers },
    });
    return response.data;
  } catch (error: any) {
    const message = error?.response?.data?.message || "Network error";
    return Promise.reject(new Error(message));
  }
}

// ✅ Generic POST Request
export async function postRequest<T = any>(
  url: string,
  body: any,
  headers: Record<string, string> = {}
): Promise<T> {
  try {
    const response: AxiosResponse<T> = await axios.post(url, body, {
      withCredentials: false,
      headers: { ...headers },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || "Network error");
  }
}

// ✅ Generic PUT Request
export async function putRequest<T = any>(
  url: string,
  body: any,
  headers: Record<string, string> = {}
): Promise<T> {
  try {
    const response: AxiosResponse<T> = await axios.put(url, body, {
      withCredentials: false,
      headers: { ...headers },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || "Network error");
  }
}

// ✅ Generic PATCH Request
export async function patchRequest<T = any>(
  url: string,
  body: any,
  headers: Record<string, string> = {}
): Promise<T> {
  try {
    const response: AxiosResponse<T> = await axios.patch(url, body, {
      withCredentials: false,
      headers: { ...headers },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || "Network error");
  }
}

// ✅ Generic DELETE Request
export async function deleteRequest<T = any>(
  url: string,
  headers: Record<string, string> = {}
): Promise<T> {
  try {
    const response: AxiosResponse<T> = await axios.delete(url, {
      withCredentials: false,
      headers: { ...headers },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || "Network error");
  }
}
