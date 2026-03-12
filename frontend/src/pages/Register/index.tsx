import React from "react";
import { useForm } from "react-hook-form";
import Input from "@/common/Input/index";
import PasswordInput from "@/common/Input/PasswordInput";
import Button from "@/common/Button";
import type { Signup } from "@/types";
import { signupUser } from "@/api/auth.api";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupSchema } from "@/schema/signUpSchema";
import { showError, showSuccess } from "@/utils/toast.util";


const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Signup>({ resolver: yupResolver(signupSchema) });

  const onSubmit = async (data: Signup) => {
    try {
     await signupUser(data);
     showSuccess("Signup Successfull")
    
      navigate(ROUTES.LOGIN.path);
    } catch (error) {
      showError("Signup error")
      console.error("Signup Error:", error);
    }
  };
  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-emerald-50">
  <form
    onSubmit={handleSubmit(onSubmit)}
    className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg "
  >
    <h2 className="text-2xl font-semibold mb-6 text-center text-emerald-700">
      Sign Up
    </h2>

    <Input
      label="User Name"
      name="name"
      register={register}
      error={errors.name}
      placeholder="Enter your name"
    />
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

    <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
      Register
    </Button>

    <p className="mt-4 text-center text-sm text-emerald-700">
      Already have an account?{" "}
      <Link to={ROUTES.LOGIN.path} className="text-blue-600 hover:underline">
        Login
      </Link>
    </p>
  </form>
</div>


  );
};

export default Register;
