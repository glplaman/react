import { useRef } from "react"
import Test from "./Test"
// 函数组件
// const Test = (props) => {
//   return (
//     <div ref={props.ref}>test</div>
//   )
// }
const UseRef = () => {
  const ipt = useRef()
  const tmp = useRef()
  const handleIpt = () => {
    console.log(ipt.current);
    console.log(tmp.current.value);
  }
  return (
    <div>
      <input type="text" ref={ipt} onChange={handleIpt} />
      <Test ref={tmp}></Test>
    </div>
  )
}

export default UseRef