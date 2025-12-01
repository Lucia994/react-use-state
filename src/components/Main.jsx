import { languages } from "../data/languages";
import Card from "./Card";
import Button from "./Button";
import { useState } from "react";

export default function Main() {
  const [isShow, setIsShow] = useState(false);
  return (
    <main>
      <section className="btn-section">
        <Button onClick={() => setIsShow(!isShow)} />
      </section>
      <section className="card-section">
        {isShow && (
          <div className="card">
            {languages.map((language) => (
              <Card
                key={language.id}
                title={language.title}
                description={language.description}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
