import { useEffect, useState, useMemo } from "react";
import supabase from "../../utils/supabase-client";
import logo from "../../assets/starCup.svg";
// fontsource 1
import '@fontsource/montecarlo';
// fontsource 2
import styles from "./Rank.module.css";

export default function Rank() {
  const courses = [{ id: 0, title: '软件项目管理' }, { id: 1, title: '计算机应用基础' }, { id: 2, title: '计算机网络' }, { id: 3, title: 'WEB前端' }]
  const [ranks, setRanks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [course, setCourse] = useState(courses[0].title);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  useEffect(() => {
    getRanks();
  }, [course]);

  const getRanks = async () => {
    setIsLoading(true);
    const { error, data } = await supabase.from("ranks").select('id,usn,uname,ucredit,uclass').eq("ucourse", course);
    if (error) {
      console.error(error);
      return;
    }
    console.log('data', data);
    setRanks(data);
    setIsLoading(false);
  };

  const requestSort = (key) => {
    let direction = "asc";
    // 如果点击的是当前正在排序的列，则切换方向；否则默认为升序
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  const sortedRanks = useMemo(() => {
    if (!ranks || !sortConfig.key) return ranks;

    // 复制一份数组以免修改原数据
    const sortableItems = [...ranks];

    sortableItems.sort((a, b) => {
      // 处理可能为 null 的情况
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      return 0;
    });

    return sortableItems;
  }, [ranks, sortConfig]);

  return (
    <div className={styles.rank}>
      <nav className={styles.nav}>
        <img className={styles.img} src={logo} alt="logo" />
        <ul>
          {courses.map(item => (
            <li key={item.id} onClick={() => setCourse(item.title)} className={course == item.title ? styles.active : ""}>
              {item.title}
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.cont}>

        <div className={`${styles.grid} ${styles.header}`}>
          <span onClick={() => requestSort("usn")}>学号 {sortConfig.key === "usn" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
          <span onClick={() => requestSort("uname")}>姓名 {sortConfig.key === "uname" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
          <span onClick={() => requestSort("ucredit")}>积分 {sortConfig.key === "ucredit" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
          <span onClick={() => requestSort("uclass")}>班级 {sortConfig.key === "uclass" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
        </div>

        {isLoading ? <div className={styles.mask}>Loading...</div> : (
          ranks.length ? (
            <div className={styles.wrap}>
              {sortedRanks.map((item) => (
                <div className={styles.grid} key={item.id}>
                  <span>{item.usn}</span>
                  <span>{item.uname}</span>
                  <span><span className={styles.desktop}>{'⭐'.repeat(item.ucredit)}</span><span className={styles.mobile}>{item.ucredit}</span></span>
                  <span>{item.uclass}</span>
                  {/* <td>{item.updated_at ? new Date(item.updated_at).toLocaleString("zh-CN") : "-"}</td> */}
                </div>
              ))}
            </div>
          ) : <div className={styles.mask}>Empty...</div>
        )}

      </div>
    </div>
  );
}
