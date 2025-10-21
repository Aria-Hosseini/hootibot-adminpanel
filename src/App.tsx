import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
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
import NewBlog from "./pages/NewBlog";
import BlogsList from "./pages/BlogsList";
import { ArticleProvider } from "./context/ArticleContext";

function AppContent() {
  const location = useLocation();
  const hideTopbarRoutes = ["/login", "/register"];
  const shouldShowTopbar = !hideTopbarRoutes.includes(location.pathname);

  return (
    <>
      <ProgressBar />
      {shouldShowTopbar && <Topbar />}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<Users />} />
        <Route path="/robots" element={<Robots />} />
        <Route path="/setting" element={<Setting />} />
        <Route path="/announcement" element={<Announcement />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin-info" element={<AdminInfo />} />
        <Route path="/sessions" element={<Sessions />} />
        <Route path="/blog/new-blog" element={<NewBlog />} />
        <Route path="/blog/blogs-list" element={<BlogsList />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ArticleProvider>
      <Router>
        <AppContent />
      </Router>
      </ArticleProvider>
    </ThemeProvider>
  );
}

export default App;
