import { useSelector } from "react-redux";
import { currentUser } from "@/redux/ducks/user";
import Layout from "@/components/Layout";

const LayoutWrapper = ({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: string[];
}) => {
  const { role } = useSelector(currentUser);

  if (allowedRoles?.includes("admin") && role === "admin") {
    return <>{children}</>;
  }

  return <Layout>{children}</Layout>;
};

export default LayoutWrapper;
