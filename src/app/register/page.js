import { getUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import RegisterForm from "../components/RegisterForm";


export default async function LoginPage() {
  const user = await getUser();

  if (user) {
    redirect("/productos");
  }

  return <RegisterForm />;
}