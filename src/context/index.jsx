import { createContext, useState } from "react";

const MyCtx = createContext();

const MyProvider = (props) => {
  const [stage, setStage] = useState(false)

  return (
    <>
      <MyCtx.Provider value={{
        // your share data here
        stage,
        setStage
      }}>
        {props.children}
      </MyCtx.Provider>
    </>
  )
}
export {
  MyCtx,
  MyProvider
}