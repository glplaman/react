import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import styles from "./center.module.css";

export default function () {
  const [user, setUser] = useState({ name: "", credit: 0 });
  let [searchParams] = useSearchParams()
  console.log(searchParams.get('id'));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(user);
  };
  return (
    <div className="container">
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.item}>
          <label>姓名</label>
          <input
            type="text"
            onChange={(e) => {
              setUser((prev) => ({ ...prev, name: e.target.value }));
            }}
          />
        </div>
        <div className={styles.item}>
          <label>积分</label>
          <input
            type="text"
            onChange={(e) => {
              setUser((prev) => ({ ...prev, credit: e.target.value }));
            }}
          />
        </div>
        <button type="submit">submit</button>
      </form>
    </div>
  );
}
