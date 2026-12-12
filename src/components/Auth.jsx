
import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

const Auth = () => {
  const { isAuthenticated, toggleAuth } = useContext(AuthContext);

  return (
    <div>
      <h2>Robot Verification</h2>

      <input
        type="checkbox"
        checked={isAuthenticated}
        onChange={(e) => toggleAuth(e.target.checked)}
      />

      <label> I'm not a robot </label>

      {isAuthenticated ? (
        <h3>Authenticated Successfully!</h3>
      ) : (
        <h3>Please verify that you are not a robot.</h3>
      )}
    </div>
  );
};

export default Auth;
