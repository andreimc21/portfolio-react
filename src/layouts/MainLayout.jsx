import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#081b29] text-white">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}