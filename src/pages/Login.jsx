import { Card, Input, Button, Typography, Segmented } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const { Title, Text } = Typography;
const handleLogin = () => {
  localStorage.setItem("role", role);
  role === "Admin" ? navigate("/admin") : navigate("/employee");
};

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("Admin");

  const handleLogin = () => {
    if (role === "Admin") {
      navigate("/admin");
    } else {
      navigate("/employee");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "url('/src/assets/login-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative"
      }}
    >
      {/* LIGHT BACKGROUND OVERLAY (LOW VISIBILITY) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(255,255,255,0.75)"
        }}
      />

      {/* CENTER LOGIN CARD */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Card
          bordered={false}
          style={{
            width: 420,
            borderRadius: 18,
            background: "#ffffff",
            padding: "20px 18px",
            boxShadow:
              "0 40px 90px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.8)"
          }}
        >
          {/* HEADER */}
          <Title
            level={3}
            style={{
              textAlign: "center",
              marginBottom: 4
            }}
          >
            B S A
          </Title>

          <Text
            type="secondary"
            style={{
              display: "block",
              textAlign: "center",
              marginBottom: 26
            }}
          >
            Sign in to continue
          </Text>

          {/* ROLE SELECTOR */}
          <Segmented
            block
            value={role}
            onChange={setRole}
            options={[
              { label: "Admin", value: "Admin" },
              { label: "Employee", value: "Employee" }
            ]}
            style={{
              marginBottom: 26,
              borderRadius: 12,
              fontWeight: 500
            }}
          />

          {/* USERNAME */}
          <Text strong>Username</Text>
          <Input
            size="large"
            placeholder="Enter your ID"
            prefix={<UserOutlined />}
            style={{
              marginTop: 6,
              marginBottom: 18,
              height: 46,
              borderRadius: 10
            }}
          />

          {/* PASSWORD */}
          <Text strong>Password</Text>
          <Input.Password
            size="large"
            placeholder="••••••••"
            prefix={<LockOutlined />}
            style={{
              marginTop: 6,
              height: 46,
              borderRadius: 10
            }}
          />

          <div style={{ textAlign: "right", marginTop: 8 }}>
            <a style={{ fontSize: 13 }}>Forgot password?</a>
          </div>

          {/* LOGIN BUTTON */}
          <Button
            type="primary"
            size="large"
            block
            style={{
              marginTop: 28,
              height: 50,
              borderRadius: 12,
              fontWeight: 600,
              fontSize: 15,
              background:
                "linear-gradient(135deg, #1677ff, #2563eb)",
              border: "none",
              boxShadow: "0 10px 25px rgba(37,99,235,0.4)"
            }}
            onClick={handleLogin}
          >
            Login as {role}
          </Button>

          {/* FOOTER */}
          <Text
            style={{
              display: "block",
              marginTop: 20,
              fontSize: 12,
              textAlign: "center",
              color: "#666"
            }}
          >
            Unable to login? Contact <b>HR Support</b>
          </Text>
        </Card>
      </div>
    </div>
  );
}

export default Login;
