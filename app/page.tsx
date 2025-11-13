import type { Metadata } from "next";
import { MainPage } from "./components/main/main";
import { wrapper } from "@/lib/store";


export default function IndexPage() {
  return <MainPage />;
}

export const metadata: Metadata = {
  title: "Dummy Blogs",
};