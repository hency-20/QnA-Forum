import React from "react";
import { useForm } from "react-hook-form";
import Input from "@/common/Input/index";
import PasswordInput from "@/common/Input/PasswordInput";
import Button from "@/common/Button";
import type { Signup } from "@/types";
import { signupUser } from "@/api/user.api";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/constant/routesPath";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupSchema } from "@/schema/signUpSchema";

const Register = () => {
     const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Signup>({resolver: yupResolver(signupSchema)});

  const onSubmit = async(data: Signup) => {
    try {
      const result = await signupUser(data);
      console.log("Signup Success:", result);
      navigate(ROUTES.LOGIN.path)
     
    } catch (error) {
      console.error("Signup Error:", error);
     
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md  mx-auto p-4 bg-white rounded shadow-md"
    >
      <h2 className="text-xl font-bold mb-4 text-center">Sign Up</h2>

      <Input
        label="User Name"
        name="name"
        register={register}
        error={errors.name}
        placeholder="Enter first name"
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

      <Button type="submit" className="w-full">
        Register
      </Button>

      <p className="mt-4 text-center text-sm text-gray-600">
    Already have an account?{" "}
    <Link
      to={ROUTES.LOGIN.path}
      className="text-blue-500 hover:underline font-medium"
    >
      Login
    </Link>
  </p>
    </form>
    </div>
  
  );
};

export default Register;
