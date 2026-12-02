export default function Stats({ stats }) {
  return (
    <div className="tasks">
      <span className="dot black"></span>
      <span>
        total number of tasks : <strong>{stats.total}</strong>
        <br />
      </span>

      <span className="dot green"></span>
      <span>
        High priority : <strong>{stats.high}</strong>
        <br />
      </span>

      <span className="dot yellow"></span>
      <span>
        Medium priority : <strong>{stats.medium}</strong>
        <br />
      </span>

      <span className="dot red"></span>
      <span>
        Low priority : <strong>{stats.low}</strong>
        <br />
      </span>
    </div>
  );
}
