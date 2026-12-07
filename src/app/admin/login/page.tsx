import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/features/auth/auth";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { LoginScreen } from "@/features/auth/components/LoginScreen";
import { getContent } from "@/features/content/queries";

export const metadata: Metadata = { title: "Sign in · Backstage", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if ((await auth())?.user) redirect("/admin");
  const { settings } = await getContent();
  return (
    <LoginScreen name={settings.name}>
      <LoginForm />
    </LoginScreen>
  );
}
