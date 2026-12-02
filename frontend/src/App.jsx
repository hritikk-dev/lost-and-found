import Home from "./Component/Home"
import Login from "./Component/Login"
import Signup from "./Component/signup"
import { BrowserRouter, Routes, Route, Router } from "react-router-dom";
import Lost from "./Component/Lost"
import Found from "./Component/Found"
import ReportLost from "./Component/Report_Lost";
import ReportFound from "./Component/Report_Found";
import ShowItem from "./Component/ShowItem";

function App() {
  return (
    <>
      <BrowserRouter>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/Lost" element={<Lost />} />
              <Route path="/Found" element={<Found />} />
              <Route path="/ReportLost" element={<ReportLost />} />
              <Route path="/ReportFound" element={<ReportFound />}/>
              <Route path="/ShowItem" element= {<ShowItem />} />

              <Route path="/ShowItem/:id" element={<ShowItem />} />
            </Routes>
        </BrowserRouter>
      
    </>
  )
}

export default App