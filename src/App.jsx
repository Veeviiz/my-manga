import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import RecomentsSection from "./components/RecomentsSection";
import TopSection from "./components/TopSection";
import MangaDetail from "./pages/MangaDetail";
function App() {
  return (
    <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <TopSection />
              <RecomentsSection />
            </>
          }
        />
        <Route path="/manga/:id" element={<MangaDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
