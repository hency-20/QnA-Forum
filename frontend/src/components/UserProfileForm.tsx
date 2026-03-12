import { postUser } from "@/api/user.api";
import Button from "@/common/Button";
import Input from "@/common/Input";
import type { Profile } from "@/types";
import { showError, showSuccess } from "@/utils/toast.util";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const UserProfileForm = ({
  initialData,
}: {
  initialData: { name: string; bio?: string; img_url?: string };
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Profile>({
    defaultValues: {
      name: initialData.name,
      bio: initialData.bio || "",
    },
  });
  const [preview, setPreview] = useState(initialData.img_url || "");
  const onSubmit = async (data: Profile) => {
    const formData = new FormData();
    formData.append("name", data.name);
    if (data.bio) formData.append("bio", data.bio);
    if (data.img_url?.[0]) formData.append("img_url", data.img_url[0]);
    try {
      await postUser(formData);
      showSuccess("Profile Updated Successfull!");
    } catch (error) {
      console.error("Update failed:", error);
      showError("Failed to update profile");
    }
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 max-w-md mx-auto"
    >
      <Input
        label="Name"
        name="name"
        register={register}
        error={errors.name}
        placeholder="Enter your name"
      />

      <div>
        <label>Bio</label>
        <textarea
          {...register("bio")}
          className="w-full border p-2 rounded"
          rows={4}
          placeholder="Tell us about yourself..."
        />
      </div>

      <Input
        label="Photo"
        name="img_url"
        register={register}
        error={errors.img_url}
        type="file"
        accept="image/*"
        onChange={(e) => {
          if (e.target.files?.[0]) {
            const url = URL.createObjectURL(e.target.files[0]);
            setPreview(url);
          }
        }}
      />

      {preview && (
        <img src={preview} alt="Preview" className="h-20 mt-2 rounded" />
      )}

      <Button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Update Profile
      </Button>
    </form>
  );
};

export default UserProfileForm;
