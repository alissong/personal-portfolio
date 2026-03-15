import { GiRollingDices, GiBroadsword } from "react-icons/gi";
import { FaGamepad } from "react-icons/fa";
import { profile } from "../data/profile";

export default function RpgGames() {
  return (
    <section id="rpg-games" className="section alt">
      <div className="container">
        <div className="section-heading">
          <h3>RPG & Games</h3>
          <p className="section-subtitle">
            Um pouco do lado criativo que também influencia meu jeito de construir projetos.
          </p>
        </div>

        <div className="two-columns">
          <div className="card hobby-card">
            <div className="hobby-header">
              <div className="hobby-icon">
                <GiRollingDices />
              </div>
              <div>
                <h4>RPG de mesa</h4>
                <span className="hobby-label">D&D, storytelling e campanhas</span>
              </div>
            </div>

            <ul className="hobby-list">
              {profile.hobbies.rpg.map((item) => (
                <li key={item}>
                  <GiBroadsword className="list-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card hobby-card">
            <div className="hobby-header">
              <div className="hobby-icon">
                <FaGamepad />
              </div>
              <div>
                <h4>Games</h4>
                <span className="hobby-label">RPGs, ARPGs e progressão</span>
              </div>
            </div>

            <ul className="hobby-list">
              {profile.hobbies.games.map((item) => (
                <li key={item}>
                  <FaGamepad className="list-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}