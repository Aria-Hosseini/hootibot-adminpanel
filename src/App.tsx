import { BrowserRouter as Router, Routes, Route , Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Robots from "./pages/Robots";
import Setting from "./pages/Setting";
import Announcement from "./pages/Announcement";
import ProgressBar from "./components/ProgressBar";
import Topbar from "./components/Topbar";
import Stats from "./pages/Stats";
import { ThemeProvider } from "./context/ThemeContext";
import Tickets from "./pages/Tickets";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Users from "./pages/Users";
import AdminInfo from "./pages/AdminInfo";
import Sessions from "./pages/Sessions";

function App() {
  return (
    <>
      <ThemeProvider>
        <Router>
          <ProgressBar />
          <Topbar />
          <Routes>
            <Route path="/" element={<Dashboard />}/>
            <Route path="/users"  element={<Users />} />
            <Route path="/robots"  element={<Robots />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/announcement"  element={<Announcement />} />
            <Route path="/stats"  element={<Stats />} />
            <Route path="/tickets"  element={<Tickets />} />
            <Route path="/login"  element={<Login />}/>
            <Route path="/register"  element={  <Navigate  replace to="/register/real" />  } />
            <Route path="/register/real" element={<Register type="real" />} />
            <Route path="/register/legal" element={<Register type="legal" />} />
            <Route path="/admin-info" element={<AdminInfo/>} />
            <Route path="/sessions" element={<Sessions/>} />


          </Routes>
        </Router>
      </ThemeProvider>
    </>
  );
}

export default App;
