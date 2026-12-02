import { getUser } from "@/lib/auth-sever";
import { redirect } from "next/navigation";
import RegisterForm from "../components/RegisterForm";


export default async function LoginPage() {
  const user = await getUser();

  if (user) {
    redirect("/inicio");
  }

  return <RegisterForm />;
}