import { useEffect, useState, useContext } from "react";
import { ToastContainer, toast } from 'react-toastify';
import Login from "./components/Login";
import Register from './components/Register'
import { MyCtx } from "./context";

const App = () => {
  const ctx = useContext(MyCtx)

  const notify = () => toast.error("Wow so easy!", {
    position: 'top-left',
    autoClose: 1000
  });
  return (
    <>
      {ctx.stage ? <Login></Login> : <Register></Register>}
      <button onClick={() => ctx.setStage(!ctx.stage)}>switch stage</button>
      <ToastContainer />
    </>
  )
}

export default App;
