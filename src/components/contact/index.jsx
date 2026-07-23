import { useRef } from "react"
import styles from './contact.module.css'
const Contact = () => {
  const emailRef = useRef('')
  const msgRef = useRef('')
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(emailRef.current.value);
    console.log(msgRef.current.value);
  }
  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1>Contact Us</h1>
        <label htmlFor="uemail">Your email</label>
        <input type="email" id="uemail" ref={emailRef} />
        <label htmlFor="umsg">Your message</label>
        <textarea id="umsg" ref={msgRef}></textarea>
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default Contact