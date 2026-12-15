import AuthForm from "../components/auth-form";
import { register } from "../services/auth-service";
export default function Register({ onSuccess }) {
  return <AuthForm registering submit={register} onSuccess={onSuccess} />;
}
