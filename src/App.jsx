import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

import Header from "./components/header";
import Footer from "./components/footer";

import Home from "./pages/Home";
import Store from "./pages/store";
import Mouse from "./pages/mouse";
import Keyboard from "./pages/keyboard";
import accessories from "./pages/accessories";
import LaptopDetail from "./components/store/laptop-detail";
import Form from "./Sign-up/sign-up";
import Sign_in from "./Sign-up/sign-in";
import Admin from "./pages/Admin-Panal/admin";

function Layout() {
  const location = useLocation();

  // ❌ pages where header/footer should be hidden
  const hideLayout = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/store" element={<Store />} />
        <Route path="/mouse" element={<Mouse />} />
        <Route path="/laptop-detail" element={<LaptopDetail />} />
        <Route path="/form" element={<Form />} />
        <Route path="/sign-in" element={<Sign_in />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;