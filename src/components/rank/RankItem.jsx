import styles from './RankItem.module.css'
const RankItem = ({ rankItem }) => {
  return (
    <div className={styles.grid} title={rankItem.ucredit}>
      <span>{rankItem.usn}</span>
      <span>{rankItem.uname}</span>
      <span><span className={styles.desktop}>{'⭐'.repeat(rankItem.ucredit)}</span><span className={styles.mobile}>{rankItem.ucredit}</span></span>
      <span>{rankItem.uclass}</span>
      <span>{rankItem.uyear}</span>
      <span>{rankItem.uterm}</span>
      {/* <td>{rankItem.updated_at ? new Date(rankItem.updated_at).toLocaleString("zh-CN") : "-"}</td> */}
    </div>
  )
}

export default RankItem