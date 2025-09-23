import { getServerSession } from "next-auth";
import { RegisterForm } from "./register-form";
import { authOptions } from "@/lib/auth/next-auth";
import { redirect } from "next/navigation";

const page = async () => {
  const session = await getServerSession(authOptions);
  if (session?.user) redirect("/chat");

  return <RegisterForm />;
};

export default page;
