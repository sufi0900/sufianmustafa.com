// app/case-studies/page.jsx — Redirect legacy /case-studies URL to /work (Projects)
import { redirect } from "next/navigation";

export default function CaseStudiesRedirectPage() {
  redirect("/work");
}
