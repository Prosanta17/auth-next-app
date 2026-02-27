import React from "react";

const UserProfile: React.FC = async ({ params }: any) => {
  const { id } = await params;
  return <div>This is User Profile Page for user ID: {id}</div>;
};

export default UserProfile;
