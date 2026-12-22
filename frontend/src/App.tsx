import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import NotFound from "./pages/NotFound/NotFound";
import Header from "./components/Header";
import ReactQueryProvider from "./lib/tanstack/ReactQueryProvider";

export default function () {
  return (
    <ReactQueryProvider>
      <main className="main dark">
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </main>
    </ReactQueryProvider>
  );
}
