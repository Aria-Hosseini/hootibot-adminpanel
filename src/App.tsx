
import {BrowserRouter as Router , Routes , Route} from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Customers from "./pages/Customers"
import Robots from "./pages/Robots"
import Setting from "./pages/Setting"
import Announcement from "./pages/Announcement"
import ProgressBar from "./components/ProgressBar"
import Topbar from "./components/Topbar"

function App() {

  return (
    <>

      <Router>
        <ProgressBar />
        <Topbar />
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/customers" element={<Customers />}/>
          <Route path="/robots" element={<Robots />}/>
          <Route path="/setting" element={<Setting />}/>
          <Route path="/announcement" element={<Announcement />}/>
        </Routes>
      </Router>

    </>

  )
}

export default App
