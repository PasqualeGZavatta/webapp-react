import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div>
      <header>
        <h1>Header test</h1>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>FooterTest</p>
      </footer>
    </div>
  );
}
