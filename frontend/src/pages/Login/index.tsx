import React from "react";
import { useForm } from "react-hook-form";
import type { Login } from "@/types";
import { loginUser } from "@/api/user.api";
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
  } = useForm<Login>({ resolver: yupResolver(loginSchema)});

  const onSubmit = async (data: Login) => {
    try {
      const result = await loginUser(data);
       const { id, name, email, role, img } = result.data;
    await  dispatchSetUser({
        id: id,
        name: name,
        email: email,
        role: role,
        img: img,
        isLoggedIn: true,
      });
      console.log("Login Success:", result);
        navigate(ROUTES.HOME.path)
    } catch (error) {
      console.error("Login Error:", error);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-md mx-auto p-4 bg-white rounded shadow-md"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Login</h2>

        <Input
          label="Email"
          name="email"
          register={register}
          error={errors.email}
          placeholder="Enter email"
          type="email"
        />
 
        <PasswordInput
          label="Password"
          name="password"
          register={register}
          error={errors.password}
          placeholder="Enter password"
        />

        <Button type="submit" className="w-full">
          Login
        </Button>
      </form>
    </div>
  );
};

export default Login;
