import { useState, useRef, useEffect, type FormEvent } from "react";

interface EditProps {
  id: string;
  isEditing: boolean;
  name: string;
  onSave(value: string): void;
  onCancel(): void;
  onClick?(): void;
}

const EditPanel = ({
  id,
  isEditing,
  name,
  onCancel,
  onClick,
  onSave,
}: EditProps) => {
  const [editValue, setEditValue] = useState("");
  const editingFieldRef = useRef(null);
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSave(editValue);
  }
  useEffect(() => {
    if (isEditing) {
      editingFieldRef.current.focus();
    }
  }, [isEditing]);
  return (
    <form className="stack-small" onSubmit={handleSubmit} onClick={onClick}>
      <div className="form-group">
        <label className="todo-label" htmlFor={id}>
          New name for {name}
        </label>
        <input
          id={id}
          className="todo-text"
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          ref={editingFieldRef}
        />
      </div>
      <div className="btn-group">
        <button
          type="button"
          className="btn btn-light todo-cancel"
          onClick={onCancel}
        >
          Cancel
          <span className="visually-hidden">renaming {name}</span>
        </button>
        <button
          type="submit"
          className="btn btn-dark todo-edit"
          onClick={handleSubmit}
        >
          Save
          <span className="visually-hidden">new name for {name}</span>
        </button>
      </div>
    </form>
  );
};

export default EditPanel;
