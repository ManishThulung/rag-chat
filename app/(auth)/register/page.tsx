import { RegisterForm } from "./register-form";

const page = async () => {
  // const session = await getServerSession(authOptions);
  // if (session?.user) {
  //   redirect("/u");
  // }
  return <RegisterForm />;
};

export default page;
