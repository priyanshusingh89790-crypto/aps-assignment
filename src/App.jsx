import { Routes, Route, Outlet } from "react-router-dom";
import Login from "./components/pages/Login";
import Dashboard from "./components/pages/Dashboard";
import ScanDetail from "./components/pages/ScanDetail";
import { ThemeProvider } from "./components/hooks/useTemeContext";
import Header from "./components/Header";
import TopHeader from "./components/TopHeader";

const Layout = () => {
  return (
    <div className="flex">
      <Header />
      <div className="flex-1">
        <TopHeader />
        <Outlet />
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/" element={<Layout />} >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scans/:id" element={<ScanDetail />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default App;