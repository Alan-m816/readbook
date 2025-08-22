import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function OTPVerify() {
  const [otp, setOtp] = useState("");
  const email = localStorage.getItem("resetEmail");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/verify-otp", { email, otp });
      alert("✅ OTP verified");
      navigate("/reset-password");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div>
      <h2>Verify OTP</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
        <button type="submit">Verify</button>
      </form>
    </div>
  );
}
export default OTPVerify;