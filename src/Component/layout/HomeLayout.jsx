import { Outlet } from "react-router";
import Navbar from "../Share/NavBar";
import Footer from "../Share/Footer";

const HomeLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default HomeLayout;
