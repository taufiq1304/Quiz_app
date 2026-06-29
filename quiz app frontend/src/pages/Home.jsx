import { useNavigate } from "react-router-dom";

function Home() {

  // const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("user_id");
    localStorage.removeItem("is_verified");
    navigate("/login");
  };




  const  handleButton = ()=>{
    navigate("/questions")
  };



  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Welcome to Quiz App 🎉</h1>
        <p>Your authentication and verification are complete. Get ready to test your knowledge!</p>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "30px" }}>
          <button onClick={handleButton}>
            Start Quiz
          </button>
          
          <button onClick={handleLogout} className="btn-secondary">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
