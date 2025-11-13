// Need to use the React-specific entry point to import `createApi`
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { HYDRATE } from "next-redux-wrapper";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface PostsApiResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}

// Define a service using a base URL and expected endpoints
export const singlePostsApiSlice = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/posts" }),
  extractRehydrationInfo(action, { reducerPath }) {
        if (action.type === HYDRATE) {
          return action.payload[reducerPath];
        }
      },
  reducerPath: "quotesApi",
  // Tag types are used for caching and invalidation.
  tagTypes: ["Quotes"],
  endpoints: (build) => ({
    getPost: build.query<PostsApiResponse, number>({
      query: (id = 1) => `/${id}`,
    }),
  }),
});
export const { useGetPostQuery } = singlePostsApiSlice;
