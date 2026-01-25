import { BrowserRouter, Route, Routes } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Details from "./pages/Details";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Edit from "./pages/Edit";
import SearchPage from "./pages/SearchPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/blogs" element={<SearchPage />} />
        <Route path="/create" element={<Create />} />
        <Route path="/:id/edit" element={<Edit />} />
        <Route path="/:id" element={<Details />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
