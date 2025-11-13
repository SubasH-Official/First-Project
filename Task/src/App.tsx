import React from "react";
import Navbar from "./components/navbar";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/contact";
import Members from "./components/members";
import Footer from "./components/footer";
import GoogleTranslate from "./components/GoogleTranslate";
import "./App.css";

const App: React.FC = () => {
  return (
    <>
      <Navbar />
      <About />
      <Services />
      <Members />
      <Contact />
      <Footer />
      <GoogleTranslate />
    </>
  );
};

export default App;
