import "./App.css";
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Box } from "@mui/material";
import ExerciseDetail from "./pages/ExerciseDetail.js";
import Home from "./pages/Home.js";
import Navbar from "./component/Navbar.js";
import Footer from "./component/Footer.js";

function App() {
  return (
    <BrowserRouter>
      <Box width="400px" sx={{width: { xl: '1488px'}}} m="auto">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exercise/:id" element={ExerciseDetail} />
        </Routes>
        <Footer />
      </Box>
    </BrowserRouter>
  );
}

export default App;
