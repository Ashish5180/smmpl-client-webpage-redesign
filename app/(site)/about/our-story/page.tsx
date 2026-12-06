import { redirect } from "next/navigation";

export default function LegacyOurStoryRedirect() {
  redirect("/about-us");
}
