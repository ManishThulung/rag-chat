import { getServerSession } from "next-auth";
import LoginForm from "./login-form";
import { authOptions } from "@/lib/auth/next-auth";
import { redirect } from "next/navigation";

const page = async () => {
  const session = await getServerSession(authOptions);
  if (session && session.user) redirect("/chat");

  return <LoginForm />;
};

export default page;
