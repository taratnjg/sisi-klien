import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "@/Pages/Auth/Login";
import Dashboard from "@/Pages/Admin/Dashboard";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Login */}
        <Route path="/" element={<Login />} />

        {/* Halaman Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Rute tambahan bisa kamu tambahkan di bawah ini */}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
