import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!username.trim() || !password) {
      setError("نام کاربری و رمز عبور را وارد کنید");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "ورود ناموفق بود");
      }
      //بررسی توکن در middleware
      const authResponse = await fetch("http://localhost:3000/api/auth/me", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      });
      const authData = await authResponse.json();

      if (!authResponse.ok) {
        throw new Error(authData.message || "احراز هویت ناموفق");
      }
      navigate("/dashboard", {
        state: {
          user: data.user,
        },
      });
      //setSuccess(`${data.user.fullName} خوش آمدید`);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="login-page">
      <div className="login-container">
        {/*بخش معرفی ساامانه */}
        <div className="login-intro">
          <div className="brand">
            <span className="brand-icon">T</span>
            <span>Ticketing System</span>
          </div>
          <div className="intro-content">
            <h1>ارتباط منظم ، سریع و هوشمند</h1>
            <p>
              سامانه مدیریت درخواست ها و مکاتبات سازمانی برای پیگیری بهتر ، پاسخ
              گویی سریعتر ، همکاری موثر
            </p>
          </div>
          <div className="intro-footer">سامانه یکپارچه مدیریت تیکت</div>
        </div>
        {/*بخش فرم ورود */}
        <div className="login-form-section">
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>نام کاربری</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="نام کاربری خود را وارد کنید"
              />
              <label>رمز عبور</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="رمز عبور  خود را وارد کنید"
              />

              {error && <div className="login-error">{error}</div>}
              {success && <div className="login-success">{success}</div>}

              <button type="submit" className="login-button" disabled={loading}>
                {loading ? "درحال ورود..." : "ورود به سامانه"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
