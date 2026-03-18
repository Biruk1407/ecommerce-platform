const LoginForm = ({ onLogin }) => {
  return (
    <form onSubmit={onLogin}>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;