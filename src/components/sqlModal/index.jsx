import { useRef } from "react"
import styles from './sqlModal.module.css'
const SqlModal = ({ handleUsn = () => { }, handleSqlClose = () => { } }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(ipt.current.value);
    handleUsn(ipt.current.value)
  }
  const ipt = useRef()
  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <span>搜索 Searching</span>
        <div className={styles.close} onClick={handleSqlClose}>×</div>
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input className={styles.ipt} type="text" placeholder="请输入学号后4位" ref={ipt} required />
        <button className={styles.btn} type="submit">enter</button>
      </form>
    </div>
  )
}

export default SqlModal