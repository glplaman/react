import { Outlet, NavLink } from "react-router"
const course = () => {
  return (
    <>
      <h2>Course</h2>
      <nav>
        <NavLink to='front'>FrontEnd</NavLink>
        <NavLink to='back'>BackEnd</NavLink>
      </nav>
      <Outlet />
    </>
  )
}

export default course