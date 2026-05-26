import "./Card.css";

function Card({ title, description, image }) {
  function handleClick() {
    alert(title);
  }

  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />

      <div className="card-content">
        <h2>{title}</h2>
        <p>{description}</p>
        <button onClick={handleClick}>Дізнатися більше</button>
      </div>
    </div>
  );
}

export default Card;