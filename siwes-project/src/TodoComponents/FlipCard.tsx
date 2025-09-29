interface FlipProps {
  apiData: { completed: boolean; id: string; name: string }[];
}

interface ThumbsProps {
  completed: boolean;
  id: string;
  name: string;
}
function ThumbNails({ completed, id, name }: ThumbsProps) {
  return (
    <div className="Card text-center text-bg-light border-primary mb-3 h-100">
      <div className="card-header">{name}</div>
      <div className="card-body">
        <figure>
          <blockquote className="blockquote">
            <p>{`${id.toUpperCase()}: ${name}`}</p>
          </blockquote>
          <figcaption className="blockquote-footer">
            Task{" "}
            <cite title="Source Title">
              {completed ? "Completed" : "Not Completed"}
            </cite>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}

const FlipCard = ({ apiData }: FlipProps) => {
  const thumbs = apiData.map((items) => {
    return (
      <ThumbNails completed={items.completed} id={items.id} name={items.name} />
    );
  });
  return (
    <div
      id="carouselExampleAutoplaying"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">
        {thumbs.map((items) => (
          <div
            className={thumbs[0] ? "carousel-item active" : "carousel-item"}
            data-bs-interval="3000"
          >
            {items}
          </div>
        ))}
      </div>
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleAutoplaying"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleAutoplaying"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default FlipCard;
