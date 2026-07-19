import { useEffect, useState } from "react";
import supabase from "./utils/supabase-client";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Message from "./components/Message";

function App() {
  const [session, setSession] = useState(null);

  const fetchSession = async () => {
    const curSession = await supabase.auth.getSession();
    console.log(curSession);
    setSession(curSession.data.session);
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  useEffect(() => {
    fetchSession();
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  if (session)
    return (
      <>
        <div className="top-header">
          <p>Welcome {session.user.email}</p>
          <button type="button" onClick={logout}>
            quit
          </button>
        </div>
        <Message session={session}></Message>
      </>
    );

  return (
    <>
      <Login></Login>
      <Footer></Footer>
    </>
  );
}

export default App;
