interface ChildProps {
  display: string;
  onClick(value: number): void;
  items: number[];
}

export default function Child({ display, onClick, items }: ChildProps) {
  const list = [];
  const style = { backgroundColor: "red", color: "white" };

  items.map((item, index) => {
    list.push(
      <li key={index}>
        <button
          onClick={() => onClick(item)}
          style={display == item.toString() ? style : {}}
        >
          {item}
        </button>
      </li>
    );
  });
  return list.length ? list : "No item found";
}
