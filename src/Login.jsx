import { useState } from "react";
import { auth, googleProvider } from "./firebase";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();

  const handleEmail = async () => {
    try {
      if (isRegister) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate("/");
    } catch (e) {
      alert("Lỗi: " + e.message);
    }
  };

  const handleGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/");
    } catch (e) {
      alert("Lỗi: " + e.message);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: "0 auto" }}>
      <h2>{isRegister ? "Đăng ký" : "Đăng nhập"}</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ width: "100%", marginBottom: 8, padding: 8 }}
      /><br />
      <input
        type="password"
        placeholder="Mật khẩu"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ width: "100%", marginBottom: 8, padding: 8 }}
      /><br />
      <button onClick={handleEmail} style={{ width: "100%", padding: 8, marginBottom: 8 }}>
        {isRegister ? "Đăng ký" : "Đăng nhập"}
      </button>
      <button onClick={handleGoogle} style={{ width: "100%", padding: 8, marginBottom: 8, background: "#4285f4", color: "white", border: "none" }}>
        Đăng nhập bằng Google
      </button>
      <p style={{ textAlign: "center", cursor: "pointer", color: "blue" }} onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký"}
      </p>
    </div>
  );
}