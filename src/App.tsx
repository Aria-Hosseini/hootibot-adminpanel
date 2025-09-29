import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Robots from "./pages/Robots";
import Setting from "./pages/Setting";
import Announcement from "./pages/Announcement";
import ProgressBar from "./components/ProgressBar";
import Topbar from "./components/Topbar";
import Stats from "./pages/Stats";
import Accounting from "./pages/Accounting";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <>
      <ThemeProvider>
        <Router>
          <ProgressBar />
          <Topbar />
          <Routes>
            <Route path="/" element={<Dashboard />}/>
            <Route path="/customers"  element={<Customers />} />
            <Route path="/robots"  element={<Robots />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/announcement"  element={<Announcement />} />
            <Route path="/stats"  element={<Stats />} />
            <Route path="/accounting" element={<Accounting />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </>
  );
}

export default App;
