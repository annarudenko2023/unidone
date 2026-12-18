import { track } from '../lib/analytics';

const FILTERS = [
  { id: 'all', label: 'Усі' },
  { id: 'active', label: 'Активні' },
  { id: 'completed', label: 'Виконані' },
];

export default function Filters({ value, onChange, showUrgent }) {
  const items = showUrgent ? [...FILTERS, { id: 'urgent', label: 'Лише термінові' }] : FILTERS;
  return (
    <div className="filters" role="group" aria-label="Фільтр завдань">
      {items.map((f) => (
        <button
          key={f.id}
          id={f.id === 'urgent' ? 'urgent-btn' : undefined}
          className={value === f.id ? 'active' : ''}
          aria-pressed={value === f.id}
          onClick={() => { onChange(f.id); track('filter_changed', { filter: f.id }); }}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
