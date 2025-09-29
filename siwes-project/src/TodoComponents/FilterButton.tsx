interface ButtonProps {
  isPressed: boolean;
  name: string;
  setFilter(name: string): void;
}
const FilterButton = ({ isPressed, name, setFilter }: ButtonProps) => {
  return (
    <button
      type="button"
      className={isPressed ? "btn btn-primary toggle-btn" : "btn toggle-btn"}
      aria-pressed={isPressed}
      onClick={() => setFilter(name)}
    >
      <span className="visually-hidden">Show </span>
      <span>{name}</span>
      <span className="visually-hidden"> tasks</span>
    </button>
  );
};

export default FilterButton;
