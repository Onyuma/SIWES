import ReactCardFlip from "react-card-flip";
import EditPanel from "./EditPanel";
import { useState } from "react";

interface NoDataProps {
  details: string;
  onClose: () => void;
  title: string;
}

const NoData = ({ details, onClose, title }: NoDataProps) => {
  const [flipped, setFlipped] = useState(false);
  function handleClick() {
    setFlipped(!flipped);
  }
  return (
    <ReactCardFlip isFlipped={flipped}>
      <div
        className="alert alert-warning alert-dismissible fade show"
        role="alert"
        key={"front"}
        onClick={() => setFlipped(!flipped)}
      >
        <strong>{title}</strong> {details}
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="alert"
          aria-label="Close"
          onClick={onClose}
        ></button>
      </div>

      <EditPanel
        id="u21cs1096"
        isEditing={false}
        name="john"
        onCancel={() => alert("done")}
        onClick={handleClick}
        onSave={() => console.log("done")}
        key={"back"}
      />
    </ReactCardFlip>
  );
};

export default NoData;
