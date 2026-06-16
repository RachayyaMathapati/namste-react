
import { use, useState } from "react";

const LoginPage = () => {
  const [credentials, setCredentials] = useState({username:"", password:""});

  const handleSubmit = (e) => {
    e.preventDefault();
     console.log("Username:", credentials.username);
     console.log("Password:", credentials.password);    
  };

  return (
    <div className="loginMain">
      <h1>Login Page</h1>
      <form method="post" action="/login" onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={credentials.username}
            onChange={(e) => setCredentials({...credentials, username: e.target.value})}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
          />
        </div>
        <div>
          <button>Login</button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
