import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Causes from "./components/Causes";
import Campaigns from "./components/Campaigns";
import Donation from "./components/Donation";
import Footer from "./components/Footer";
import "./styles.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Causes />
      <Campaigns />
      <Donation />
      <Footer />
    </div>
  );
}

export default App;
