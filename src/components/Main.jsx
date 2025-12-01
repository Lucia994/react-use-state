import { languages } from "../data/languages";
import Card from "./Card";
import Button from "./Button";

export default function Main() {
  return (
    <main>
      <section className="btn-section">
        <Button />
      </section>
      <section className="card-section">
        <div className="card">
          {languages.map((language) => (
            <Card
              key={language.id}
              title={language.title}
              description={language.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
