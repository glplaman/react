// 分页加载
// 每页 20条记录
import { useEffect, useState, useMemo } from "react";
import supabase from "../../utils/supabase-client";
import NavHeader from "./NavHeader";
import RankItem from "./RankItem";
// import SqlModal from "../sqlModal";
// fontsource 1
import '@fontsource/montecarlo';
// fontsource 2
import styles from "./Rank.module.css";

export default function Rank() {
  const pageSize = 20;
  const courses = [
    { id: 100, title: '软件项目管理' },
    { id: 101, title: '计算机应用基础' },
    { id: 102, title: '计算机网络' },
    { id: 103, title: '前端开发' }]
  const [isLoading, setIsLoading] = useState(false);
  const [course, setCourse] = useState(courses[0].title);
  const [pageNum, setPageNum] = useState(1)
  const [curCourse, setCurCourse] = useState(courses[0].title);
  const [ranks, setRanks] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  // const [modal, setModal] = useState(false);

  const getRanks = async (pageNum = 1, pageSize = 20) => {
    const from = (pageNum - 1) * pageSize;
    const to = from + pageSize - 1;
    setIsLoading(true);
    const { error, data, count } = await supabase.from("ranks")
      .select('id,usn,uname,ucredit,uclass,uyear,uterm', { count: "exact" })
      .eq("ucourse", course)
      .order('ucredit', { ascending: false })
      .range(from, to)
    console.log(data);

    if (error) {
      // console.error(error);
      return;
    }
    // console.log('data', data);
    setRanks(data);
    setPageNum(Math.ceil(count / pageSize))
    setIsLoading(false);
  };

  // const getSqlUsn = async (usn) => {
  //   setIsLoading(true);
  //   const { error, data } = await supabase.from("ranks").select('id,usn,uname,ucredit,uclass,uyear,uterm').eq("usn", usn);
  //   if (error) {
  //     return;
  //   }
  //   setRanks(data);
  //   setIsLoading(false);
  // };

  const requestSort = (key) => {
    let direction = "desc";
    // 如果点击的是当前正在排序的列，则切换方向；否则默认为降序
    if (sortConfig.key === key && sortConfig.direction === "desc") {
      direction = "asc";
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

  const handleSelect = (title) => {
    setCourse(title)
    setCurCourse(title)
  }

  const handleSql = () => {
    // setModal(true)
  }

  // const handleSqlClose = () => {
  //   setModal(false)
  // }

  // const handleUsn = (usn) => {
  //   console.log(usn);
  //   setModal(false)
  //   getSqlUsn(usn)
  //   setCourse('')
  // }

  // depending on course
  useEffect(() => {
    getRanks();
  }, [course]);

  const Loading = () => {
    return (
      <div className={styles.mask}>
        <span className='font-mc'>Loading...</span>
      </div>
    )
  }

  const RanksList = () => {
    return (
      ranks.length ? (
        <>
          <div className={`${styles.grid} ${styles.header}`}>
            <span onClick={() => requestSort("usn")}>学号 {sortConfig.key === "usn" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
            <span onClick={() => requestSort("uname")}>姓名 {sortConfig.key === "uname" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
            <span onClick={() => requestSort("ucredit")}>积分 {sortConfig.key === "ucredit" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
            <span onClick={() => requestSort("uclass")}>班级 {sortConfig.key === "uclass" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
            <span onClick={() => requestSort("uyear")}>年度 {sortConfig.key === "uyear" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
            <span onClick={() => requestSort("uterm")}>学期 {sortConfig.key === "uterm" && (sortConfig.direction === "asc" ? "↑" : "↓")}</span>
          </div>
          {sortedRanks.map((item) => (
            <RankItem key={item.id} rankItem={item} className='className'></RankItem>
          ))}
          <div>{pageNum}</div>
        </>
      ) : <p>Empty...</p>
    )
  }

  return (
    <>
      <NavHeader courses={courses}
        curCourse={curCourse}
        handleSelect={handleSelect}
        handleSql={handleSql}></NavHeader>

      <div className={styles.cont}>
        {isLoading ? <Loading></Loading> : <RanksList></RanksList>}

        {/* {modal &&
          <div className={styles.mask} >
            <SqlModal handleSqlClose={handleSqlClose} handleUsn={handleUsn}></SqlModal>
          </div>
        } */}
      </div>

    </>
  );
}
