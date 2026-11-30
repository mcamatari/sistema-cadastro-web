import { Routes, Route, Navigate } from "react-router-dom";

import Cadastro from "./pages/Cadastro";
import Login from "./pages/Login";
import Principal from "./pages/Principal";
import RotaProtegida from "./components/RotaProtegida";

export default function Rotas() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/cadastro" replace />} />

      <Route path="/cadastro" element={<Cadastro />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/principal"
        element={
          <RotaProtegida>
            <Principal />
          </RotaProtegida>
        }
      />

      <Route path="*" element={<Navigate to="/cadastro" replace />} />
    </Routes>
  );
}
