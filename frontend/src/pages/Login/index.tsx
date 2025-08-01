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
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md bg-white rounded-xl shadow-lg p-6"
      >
        <h2 className="text-2xl font-bold text-center text-emerald-700 mb-6">
          Welcome Back 
        </h2>

        <Input
          label="Email"
          name="email"
          register={register}
          error={errors.email}
          placeholder="Enter your email"
          type="email"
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
          className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          Login
        </Button>

        <p className="mt-4 text-sm text-center text-gray-500">
          Don’t have an account?{" "}
          <span
            className="text-emerald-700 hover:underline cursor-pointer"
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
