import { getUser } from "@/lib/auth-sever";
import { redirect } from "next/navigation";
import LoginForm from "../components/LoginForm";

export default async function LoginPage() {
  const user = await getUser();

  if (user) {
    redirect("/");
  }
  
  return <LoginForm />;
}