import { useAuth } from "./context/AuthProvider";

function LoginPage() {
  const { user, login, logout } = useAuth();

  const handleLogin = () => {
    const dummyUser = {
      id: 1,
      name: "Rahul",
      email: "rahul@example.com",
    };

    login(dummyUser);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Auth Context Example</h1>

      {user ? (
        <>
          <p>Welcome, {user.name}</p>
          <p>your email is , {user.email}</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}

export default LoginPage;
