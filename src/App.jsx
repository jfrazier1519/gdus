import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/about"
              element={
                <Navigate to={{ pathname: "/", hash: "about" }} replace />
              }
            />
            <Route
              path="/schedule"
              element={
                <Navigate to={{ pathname: "/", hash: "schedule" }} replace />
              }
            />
            <Route
              path="/speakers"
              element={
                <Navigate to={{ pathname: "/", hash: "speakers" }} replace />
              }
            />
            <Route
              path="/organizer"
              element={
                <Navigate to={{ pathname: "/", hash: "organizer" }} replace />
              }
            />
            <Route
              path="/venue"
              element={<Navigate to={{ pathname: "/", hash: "venue" }} replace />}
            />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
