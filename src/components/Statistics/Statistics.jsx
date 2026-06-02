import style from "../Statistics/Statistics.module.css"

function Statistics({ title, stats }) {

    const colors = ["#4fc3f7", "#81c784", "#ffb74d", "#e57373", "#ba68c8"];

  return (
    <section className={style.statistics}>
      {title && <h2 className={style.title}>{title}</h2>}
      <ul className={style.statList}>
        {stats.map(({ id, label, percentage },index) => {
          return (
            <li className={style.item} style={{ backgroundColor: colors[index % colors.length] }} key={id}>
              <span className="label">{label}</span>
              <span className="percentage">{percentage}%</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default Statistics;
