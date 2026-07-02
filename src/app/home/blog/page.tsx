import { redirect } from "next/navigation";

export default function LegacyBlogRedirect() {
  redirect("/blog");
}
