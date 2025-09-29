import { useState, useRef, useEffect } from "react";
import EditPanel from "./EditPanel";

interface TodoProps {
  completed: boolean;
  id: string;
  name: string;
  toggleTaskCompleted: (id: string) => void;
  deleteTask: (id: string) => void;
  editTask(id: string, newName: string): void;
}
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  });
  return ref.current;
}
function Todo({
  completed,
  deleteTask,
  editTask,
  id,
  name,
  toggleTaskCompleted,
}: TodoProps) {
  const [isEditing, setEditing] = useState(false);
  const editButtonRef = useRef(null);
  const wasEditing = usePrevious(isEditing);

  function handlePopUp() {
    setEditing(true);
  }

  function handleSave(value: string) {
    if (value && value.toLowerCase().trim() !== name.toLowerCase()) {
      editTask(id, value);
      setEditing(false);
    } else {
      alert("New name can not be empty or exactly thesame with previous name");
    }
  }

  function handleCancel() {
    setEditing(false);
  }

  useEffect(() => {
    if (wasEditing && !isEditing) {
      editButtonRef.current.focus();
    }
  }, [wasEditing, isEditing]);
  return isEditing ? (
    <EditPanel
      id={id}
      isEditing={isEditing}
      name={name}
      onSave={handleSave}
      onCancel={handleCancel}
    />
  ) : (
    <li className="todo stack-small">
      <div className="c-cb">
        <input
          id={id}
          type="checkbox"
          defaultChecked={completed}
          onChange={() => toggleTaskCompleted(id)}
        />
        <label className="todo-label" htmlFor={id}>
          {name}
        </label>
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn"
          onClick={() => handlePopUp()}
          ref={editButtonRef}
        >
          Edit
          <span className="visually-hidden">{name}</span>
        </button>
        <button
          type="button"
          className="btn btn__danger"
          onClick={() => deleteTask(id)}
        >
          Delete <span className="visually-hidden">{name}</span>
        </button>
      </div>
    </li>
  );
}

export default Todo;
