import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

// "/" is normally redirected by src/proxy.ts; this is a fallback.
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}
