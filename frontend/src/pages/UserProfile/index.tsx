import { getUser } from "@/api/user.api";
import UserProfileForm from "@/components/UserProfileForm";
import React, { useEffect, useState } from "react";

const Profile = () => {
  const [profileData, setProfileData] = useState<{
    name: string;
    bio?: string;
    img_url?: string;
  } | null>(null);
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getUser();
        const { name, profile } = response.data;
        console.log(name, profile, "user data");

        setProfileData({
          name,
          bio: profile.bio || "",
          img_url: profile.img_url,
        });
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    };
    fetchProfile();
  }, []);

  if (!profileData)
    return <div className="text-center mt-10">Loading profile...</div>;
  return (
    <>
      <div className="p-6 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Edit Profile</h2>
        <UserProfileForm initialData={profileData} />
      </div>
    </>
  );
};

export default Profile;
