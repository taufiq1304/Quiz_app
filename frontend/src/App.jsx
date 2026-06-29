import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home"; 
import OTPPage from "./pages/opt";
import QuestionsList from "./components/questionCard";
import Leaderboard from "./components/leaderboard";
import Result from "./pages/Result";
// import ProtectedRoute from "./components/ProtectedRoute";
// import PublicRoute from "./components/PublicRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home/>} />  
        <Route path="/otp" element={<OTPPage/>} />  
        <Route path="/questions" element={<QuestionsList/>} />
        <Route path="/leaderboard" element={<Leaderboard/>} /> 
        <Route path="/result" element={<Result />} /> 
      </Routes>
    </BrowserRouter>
  );
}
export default App; 
