import { useParams, useNavigate } from "react-router"
const Test = () => {
  let { num } = useParams()
  const nav = useNavigate()
  return (
    < >
      <p>test</p>
      <p>{num}</p>

      <p onClick={() => nav('/center')}>to Center</p>
    </>
  )
}

export default Test
