import LoginForm from "./login-form";

const page = async () => {
  // const session = await getServerSession(authOptions);
  // if (session && session.user) redirect("/chat");

  return <LoginForm />;
};

export default page;
