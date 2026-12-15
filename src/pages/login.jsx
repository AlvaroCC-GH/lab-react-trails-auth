import AuthForm from "../components/auth-form";
import { login } from "../services/auth-service";
export default function Login({ onSuccess }) {
  return <AuthForm submit={login} onSuccess={onSuccess} />;
}
