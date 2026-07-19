import { useEffect, useState } from "react";
import supabase from "../utils/supabase-client";
import { Link } from "react-router";
import "./Register.css";
export default function () {
  const [uemail, setUemail] = useState("");
  const [upass, setUpass] = useState("");
  const handleRegister = async (e) => {
    e.preventDefault();
    const { data, error } = await supabase.auth.signUp({
      email: uemail,
      password: upass,
      // options: {
      //   emailRedirectTo: "https://example.com/welcome",
      // },
    });
    if (error) {
      console.error(error.message);
      return;
    }
    setUemail("");
    setUpass("");
  };

  return (
    <div className="container">
      <form onSubmit={handleRegister}>
        <h2>Register</h2>
        <input type="email" placeholder="Your email" onChange={(e) => setUemail(e.target.value)} required />
        <input type="password" placeholder="Your pass" onChange={(e) => setUpass(e.target.value)} required />
        <button type="submit">submit</button>
        <div>Already have an acount? <Link to='/login'>Login</Link></div>
      </form>
    </div>
  );
}
