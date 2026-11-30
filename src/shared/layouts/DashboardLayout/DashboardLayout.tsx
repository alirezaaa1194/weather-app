import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import "./DashboardLayout.css";

function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="layout-container">
      <Header />
      <main className="main">{children}</main>
      <Footer />
    </div>
  );
}

export default DashboardLayout;
