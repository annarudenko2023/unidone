export default function StatsBar({ stats }) {
  return (
    <div className="stats" data-testid="stats">
      <span>
        Виконано {stats.done} з {stats.total}
      </span>
      <div className="progress" aria-label={`Прогрес ${stats.progress}%`}>
        <div className="progress-fill" style={{ width: `${stats.progress}%` }} />
      </div>
      <span>{stats.progress}%</span>
    </div>
  );
}
