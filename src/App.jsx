import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./AuthContext";
import Home from "./Home";
import NovelDetail from "./NovelDetail";
import ReadChapter from "./ReadChapter";
import Login from "./Login";
import Library from "./Library";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/library" element={<Library />} />
          <Route path="/novel/:id" element={<NovelDetail />} />
          <Route path="/novel/:id/chapter/:chapterId" element={<ReadChapter />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}