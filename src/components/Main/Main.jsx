import Card from "../Card/Card";

function Main({ cards }) {

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit,minmax(300px,1fr))",
        gap: "20px",
        padding: "30px"
      }}
    >

      {cards.map((card) => (

        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          image={card.image}
        />

      ))}

    </div>
  );
}

export default Main;