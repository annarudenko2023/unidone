const FILTERS = [
  { id: 'all', label: 'Усі' },
  { id: 'active', label: 'Активні' },
  { id: 'completed', label: 'Виконані' },
];

export default function Filters({ value, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Фільтр завдань">
      {FILTERS.map((f) => (
        <button
          key={f.id}
          className={value === f.id ? 'active' : ''}
          aria-pressed={value === f.id}
          onClick={() => onChange(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
