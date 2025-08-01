import { useForm } from "react-hook-form";
import type { Login } from "@/types";
import { loginUser } from "@/api/auth.api";
import Input from "@/common/Input";
import PasswordInput from "@/common/Input/PasswordInput";
import Button from "@/common/Button";
import { dispatchSetUser } from "@/redux/dispatch/user.dispatch";
import { loginSchema } from "@/schema/loginSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Login>({ resolver: yupResolver(loginSchema) });

  const onSubmit = async (data: Login) => {
    try {
      const result = await loginUser(data);
      const { id, name, email, role, img } = result.data;
      await dispatchSetUser({
        id,
        name,
        email,
        role,
        img,
        isLoggedIn: true,
      });
      console.log("Login Success:", result);
      if(role == "user"){navigate(ROUTES.HOME.path);}else{
        navigate(ROUTES.ADMINDASH.path)
      }
      
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  return (
 <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#eef1fc] to-[#dbe2ff] px-4">
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="w-full max-w-md bg-white text-[#2a348e] rounded-3xl shadow-2xl p-10 space-y-6"
  >
    <h2 className="text-3xl font-bold text-center">Login to Your Account</h2>

    <Input
      label="Email"
      name="email"
      register={register}
      error={errors.email}
      placeholder="Enter your email"
    />

    <PasswordInput
      label="Password"
      name="password"
      register={register}
      error={errors.password}
      placeholder="Enter your password"
    />

    <Button
      type="submit"
      className="w-full bg-[#2a348e] hover:bg-[#1e287a] text-white py-2 rounded-lg font-semibold transition-all"
    >
      Login
    </Button>

    <p className="text-center text-sm text-gray-600">
      Don’t have an account?{" "}
      <span
        className="text-[#2a348e] font-medium cursor-pointer hover:underline"
        onClick={() => navigate(ROUTES.REGISTER.path)}
      >
        Sign up
      </span>
    </p>
  </form>
</div>

  );
};

export default Login;
