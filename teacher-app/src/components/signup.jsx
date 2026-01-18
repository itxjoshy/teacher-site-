import React, { useState } from "react";
import { auth, db } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./styles/signup.css";

function App() {
  const [role, setRole] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [extra1, setExtra1] = useState("");
  const [extra2, setExtra2] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
        const user = userCredential.user;

        // get the role from Firestore
        const docSnap = await getDoc(doc(db, "users", user.uid));
        if (docSnap.exists()) {
          const userData = docSnap.data();
          if (userData.role === "teacher") navigate("/teacher-dashboard");
          else navigate("/parent-dashboard");
        } else {
          setMessage("❌ No role found for this user");
        }
      } else {
        // Sign up
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        const user = userCredential.user;

        // Save the role and extra info in Firestore
        await setDoc(doc(db, "users", user.uid), {
          fullName,
          email,
          role,
          extra1,
          extra2,
        });

        if (role === "teacher") navigate("/teacher-dashboard");
        else navigate("/parent-dashboard");
      }
    } catch (err) {
      setMessage("❌ " + err.message);
    }
  };

  return (
    <div className="signup-container">
      {!role ? (
        <div className="role-selection">
          <h2>Sign Up As</h2>
          <button onClick={() => setRole("teacher")}>Teacher</button>
          <button onClick={() => setRole("parent")}>Parent</button>
        </div>
      ) : (
        <form className="signup-form" onSubmit={handleSubmit}>
          <h2>
            {isLogin ? "Login" : "Sign Up"} as {role}
          </h2>

          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {role === "teacher" && !isLogin && (
            <>
              <input
                type="text"
                placeholder="Subject(s) you teach"
                value={extra1}
                onChange={(e) => setExtra1(e.target.value)}
              />
              <input
                type="text"
                placeholder="Experience (years)"
                value={extra2}
                onChange={(e) => setExtra2(e.target.value)}
              />
            </>
          )}

          {role === "parent" && !isLogin && (
            <>
              <input
                type="text"
                placeholder="Child's Name"
                value={extra1}
                onChange={(e) => setExtra1(e.target.value)}
              />
              <input
                type="text"
                placeholder="Child's Grade"
                value={extra2}
                onChange={(e) => setExtra2(e.target.value)}
              />
            </>
          )}

          <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>

          <p>
            {isLogin ? "New here?" : "Already have an account?"}{" "}
            <button type="button" onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Sign Up" : "Login"}
            </button>
          </p>

          <button
            type="button"
            onClick={() => {
              setRole("");
              setIsLogin(false);
              setMessage("");
            }}
            className="back-btn"
          >
            Back
          </button>

          {message && <p className="message">{message}</p>}
        </form>
      )}
    </div>
  );
}

export default App;
