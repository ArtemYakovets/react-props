import Card from "../Card/Card";
import "./Main.css";

function Main({ cards }) {
  return (
    <main className="main">
      <h1>Галерея карток React</h1>
      <p className="subtitle">
        Дані передаються у компоненти через props.
      </p>

      <div className="cards-list">
        {cards.map((card) => (
          <Card
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
          />
        ))}
      </div>
    </main>
  );
}

export default Main;