export default function StatsBar({ stats, overdue = 0 }) {
  return (
    <div className="stats" data-testid="stats">
      <span>
        Виконано {stats.done} з {stats.total}
      </span>
      <div className="progress" aria-label={`Прогрес ${stats.progress}%`}>
        <div className="progress-fill" style={{ width: `${stats.progress}%` }} />
      </div>
      <span>{stats.progress}%</span>
      {overdue > 0 && (
        <span className="overdue-count" title="Невиконані завдання з дедлайном у минулому" aria-live="polite">
          Прострочено: {overdue}
        </span>
      )}
    </div>
  );
}
