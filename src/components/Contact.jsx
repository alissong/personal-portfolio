import { profile } from "../data/profile";
import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const { contact } = profile;

  return (
    <section id="contact" className="section">
      <div className="container">
        <h3>Contato</h3>

        <div className="contact-box">
          <p className="contact-intro">
            Quer trocar uma ideia sobre infraestrutura, automação, cloud ou projetos?
          </p>

          <div className="contact-links">
            <a
              href={`mailto:${contact.email}`}
              className="contact-link"
              aria-label="Enviar email"
            >
              <span className="contact-icon">
                <MdEmail />
              </span>
              <span>{contact.email}</span>
            </a>

            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
              aria-label="GitHub"
            >
              <span className="contact-icon">
                <FaGithub />
              </span>
              <span>GitHub</span>
            </a>

            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
              aria-label="LinkedIn"
            >
              <span className="contact-icon">
                <FaLinkedin />
              </span>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}