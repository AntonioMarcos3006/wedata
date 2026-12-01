import { Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import MeuPerfil from "./pages/MeuPerfil/MeuPerfil";
import OutrosPerfis from "./pages/OutrosPerfis/OutrosPerfis";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<MeuPerfil />} />
          <Route path="/perfis" element={<OutrosPerfis />} />
          <Route path="*" element={<MeuPerfil />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
