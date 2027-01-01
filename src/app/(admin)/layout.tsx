import { ReactNode } from "react";
import { AdminLayout } from "@/components/adminlayout";

type Props = {
  children: ReactNode;
};

const Layout = ({ children }: Props) => {
  return <AdminLayout>{children}</AdminLayout>;
};

export default Layout;
