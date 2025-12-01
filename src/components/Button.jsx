import { languages } from "../data/languages";

export default function Button() {
  return (
    <section className="btn-section">
      {languages.map((language) => (
        <button>
          <h3>{language.title}</h3>
        </button>
      ))}
    </section>
  );
}
