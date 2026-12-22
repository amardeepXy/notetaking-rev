import { useQuery } from "@tanstack/react-query";
import { apiConfig } from "../config";

export interface IResponse<T = undefined> {
  status: "ok" | "bad";
  message: string;
  data?: T;
}

export interface INote {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const BASE_URL = apiConfig.baseUrl;

export const useGetNote = (noteId: string) =>
  useQuery({
    queryKey: ["note", noteId],
    queryFn: async (): Promise<IResponse<INote>> => {
      const res = await fetch(`${apiConfig.baseUrl}/notes/${noteId}`);
      if (!res) throw new Error("Note not found");
      return (await res.json()) as IResponse;
    },
  });

export const useGetAllNote = () => {
  console.log("Sending request");
  return useQuery({
    queryKey: ["notes"],
    queryFn: async (): Promise<IResponse<INote[]>> => {
      const res = await fetch(`${BASE_URL}/notes`);
      if (!res) throw new Error("Something wrong");
      return await res.json();
    },
  });
};
