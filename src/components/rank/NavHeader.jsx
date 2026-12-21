import { useState, useEffect } from "react";
import logo from "../../assets/starCup.svg";
// import search from '../../assets/search.svg'
import styles from './NavHeader.module.css'
import { IoClose, IoMenu } from "react-icons/io5";
const NavHeader = ({ courses, curCourse, handleSelect = () => { }, handleSql = () => { } }) => {
  const [isShow, setIsShow] = useState(false)
  const handleClick = (title) => {
    handleSelect(title)
    setIsShow(false)
  }

  useEffect(() => {
    setIsShow(false)
  }, [curCourse])

  return (
    <nav className={styles.nav}>
      <img className={styles.img} src={logo} alt="logo" />
      <div className={styles.ham} onClick={() => setIsShow(!isShow)}>
        {isShow ? <IoClose /> : <IoMenu />}
      </div>
      <ul className={isShow ? styles.show : ''}>
        {courses.map(item => (
          <li key={item.id} onClick={() => handleClick(item.title)} className={item.title == curCourse ? styles.active : ''}>
            {item.title}
          </li>
        ))}
      </ul>
      {/* <div className={styles.search} onClick={handleSql}><img src={search} alt="search" /></div> */}
    </nav>
  )
}

export default NavHeader