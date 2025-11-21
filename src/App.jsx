import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BottomNavBar from "./components/BottomNavbar";


// Pages
import Home from "./pages/Home";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Kids from "./pages/Kids";
import Brands from "./pages/Brands";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AccountPage from "./pages/AccountPage";


const App = () => {
return (
<Router>
<div className="min-h-screen flex flex-col">
<Navbar />


{/* main gets extra bottom padding so fixed bottom nav won't overlap content */}
<main className="flex-grow mt-[15px] pb-20">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/women" element={<Women />} />
<Route path="/men" element={<Men />} />
<Route path="/kids" element={<Kids />} />
<Route path="/brands" element={<Brands />} />
<Route path="/contact" element={<Contact />} />
{/* NEW: route for Account page */}
<Route path="/account" element={<AccountPage />} />
</Routes>
</main>


{/* spacer so Footer content isn't hidden behind fixed bottom nav */}
<div aria-hidden className="h-20" />


{/* Footer (desktop & mobile) */}
<Footer />


{/* Always-on fixed bottom nav */}
<BottomNavBar />
</div>
</Router>
);
};


export default App;