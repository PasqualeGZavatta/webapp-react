import { Outlet } from "react-router";
import HeaderLayout from "./HeaderLayout";
import FooterLayout from "./FooterLayout";
import { ToastContainer } from "react-toastify";

export default function AppLayout() {
  return (
    <>
      <div className="d-flex flex-column min-vh-100">
        <HeaderLayout />
        <main className="px-4 py-2">
          <Outlet />
        </main>
        <ToastContainer position="bottom-right" />
        <FooterLayout />
      </div>
    </>
  );
}
