// Кнопка для перевірки Sentry (Лаба 6). Показується лише коли VITE_SHOW_DEBUG=true.
export default function ErrorTrigger() {
  function throwError() {
    throw new Error('Sentry Test Error: Something went wrong!');
  }
  return (
    <button className="debug-btn" onClick={throwError}>
      Break the world
    </button>
  );
}
