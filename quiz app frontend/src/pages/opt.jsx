import { useState } from "react";
import { useNavigate } from "react-router-dom";

function OTPPage() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const email = localStorage.getItem("email");

  const handleVerifyOtp = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/1.0/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            otp,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("OTP Verified Successfully");

        localStorage.setItem("is_verified", "true");

        navigate("/home");
      } else {
        alert(data.message || "Invalid OTP");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  //  if ("is_verified") {
  //   return <Navigate to="/home" replace />;
  // }

  const handleResendOtp = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/1.0/send-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("OTP Sent Successfully");
      }
    } catch (error) {
      console.log(error);
    }
  };


  
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Verify OTP</h2>
        <p style={{ marginBottom: "24px" }}>We've sent a code to your registered email address.</p>

        <div className="form-group" style={{ marginBottom: "24px" }}>
          <label>One-Time Password</label>
          <input
            type="text"
            className="otp-input"
            placeholder="•••••"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={5}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <button onClick={handleVerifyOtp}>
            Verify OTP
          </button>

          <button
            onClick={handleResendOtp}
            className="btn-secondary"
          >
            Resend OTP
          </button>
        </div>
      </div>
    </div>
  );
}

export default OTPPage;
