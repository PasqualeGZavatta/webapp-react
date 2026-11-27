import { Outlet } from "react-router";
import HeaderLayout from "./HeaderLayout";
import FooterLayout from "./FooterLayout";

export default function AppLayout() {
  return (
    <div>
      <HeaderLayout />

      <main>
        <Outlet />
      </main>
      <footer>
        <FooterLayout />
      </footer>
    </div>
  );
}
