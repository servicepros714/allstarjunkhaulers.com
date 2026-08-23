import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import MobileCallBar from "./components/MobileCallBar/MobileCallBar.jsx";
import Home from "./pages/Home.jsx";
import GetEstimate from "./pages/GetEstimate/GetEstimate.jsx";

function App() {
  const location = useLocation();
  const isEstimateRoute = location.pathname.startsWith("/get-estimate");

  return (
    <>
      {!isEstimateRoute && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/get-estimate" element={<GetEstimate />} />
      </Routes>
      {!isEstimateRoute && <Footer />}
      {!isEstimateRoute && <MobileCallBar />}
    </>
  );
}

export default App;
