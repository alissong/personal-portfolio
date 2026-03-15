import { profile } from "../data/profile";
import backgroundImage from "../assets/background.jpg";
import profilePhoto from "../assets/profile-photo.jpeg";

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(11, 16, 32, 0.82), rgba(11, 16, 32, 0.92)), url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Infrastructure • DevOps • RPG</p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p className="hero-text">{profile.tagline}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Ver projetos
            </a>
            <a className="btn btn-secondary" href="#contact">
              Falar comigo
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-photo-card">
            <img
              src={profilePhoto}
              alt="Foto de Alisson Gomes Souza"
              className="profile-photo"
            />
          </div>
        </div>
      </div>
    </section>
  );
}