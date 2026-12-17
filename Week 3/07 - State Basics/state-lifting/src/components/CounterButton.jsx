function CounterButton({ onIncrement }) {
  return (
    <button type="button" onClick={onIncrement}>
      Increment
    </button>
  );
}

export default CounterButton;