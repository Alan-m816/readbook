import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import ForgotPassword from "./components/ForgotPassword";
import OTPVerify from "./components/OTPVerify";
import ResetPassword from "./components/ResetPassword";
import Navbar from "./components/Navbar";
import MyBooks from "./components/MyBooks";
import Home from "./pages/Home";
import AllBooks from "./components/AllBooks";

import Footer from "./components/Footer";
import SearchBook from "./components/SearchBook";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp-verify" element={<OTPVerify />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/home" element={<Home />} />
        <Route path="/navbar" element={<Navbar />} />
        <Route path="/MyBooks" element={<MyBooks />} />

        <Route path="/allbooks" element={<AllBooks />} />
        <Route path="/searchbook" element={<SearchBook />} />

        <Route path="/footer" element={<Footer />} />
       
      </Routes>
    </Router>
  );
}

export default App;