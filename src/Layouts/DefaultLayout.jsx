import { useContext } from "react";
import { LayoutContext } from "../Context/LayoutContext";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import Sidebar from "../Components/Sidebar";
import { Outlet } from "react-router-dom";

const DefaultLayout = () => {
  const { isSidebarOpen } = useContext(LayoutContext);

  return (
    <div className="default-layout">
      <Header />
      <div>
        {isSidebarOpen && <Sidebar />}
        <main className="main-content">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default DefaultLayout;
