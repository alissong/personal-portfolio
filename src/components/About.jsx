import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h3>Sobre mim</h3>
        <p className="section-text">{profile.about}</p>
      </div>
    </section>
  );
}
