import Catalog from "../pages/Catalog"; // Товары компонентти импорттойбуз
import "./Catalog.css"
function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Главная</h1>
        <p>Биздин жаңы коллекциялар</p>
      </section>

      <section className="new-collection">
        <h2>Новая коллекция</h2>
        <Catalog /> {/* Бул жерде бардык товарлар чыгат */}
      </section>
    </div>
  );
}

export default Home;