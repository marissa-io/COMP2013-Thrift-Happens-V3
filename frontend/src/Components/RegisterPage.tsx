import AuthFormComponent from "./AuthFormComponent";
import useAuthForm from "../hooks/useAuthForm";

export default function RegisterPage() {
  const auth = useAuthForm("register");
  return <AuthFormComponent {...auth} currentPage="Register" nextPage="login" />;
}