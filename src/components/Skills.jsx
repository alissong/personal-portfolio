import {
  FaAws,
  FaDocker,
  FaGithub,
  FaLinux,
} from "react-icons/fa";
import {
  SiTerraform,
  SiKubernetes,
  SiJenkins,
  SiDatadog,
  SiNginx,
} from "react-icons/si";

const skills = [
  {
    name: "AWS",
    icon: <FaAws />,
    tooltip: "Cloud computing, networking, IAM, compute and infrastructure services.",
  },
  {
    name: "Terraform",
    icon: <SiTerraform />,
    tooltip: "Infrastructure as Code for provisioning and managing cloud resources.",
  },
  {
    name: "Terragrunt",
    icon: <SiTerraform />,
    tooltip: "Wrapper for Terraform to keep modules DRY and easier to manage.",
  },
  {
    name: "Docker",
    icon: <FaDocker />,
    tooltip: "Containerization for consistent development and deployment environments.",
  },
  {
    name: "Kubernetes",
    icon: <SiKubernetes />,
    tooltip: "Container orchestration, scaling and workload management.",
  },
  {
    name: "GitHub Actions",
    icon: <FaGithub />,
    tooltip: "CI/CD automation for build, test and deployment workflows.",
  },
  {
    name: "Jenkins",
    icon: <SiJenkins />,
    tooltip: "Automation server used for pipelines and delivery workflows.",
  },
  {
    name: "Linux",
    icon: <FaLinux />,
    tooltip: "System administration, scripting and infrastructure operations.",
  },
  {
    name: "Datadog",
    icon: <SiDatadog />,
    tooltip: "Observability, monitoring, logs and dashboards.",
  },
  {
    name: "Nginx",
    icon: <SiNginx />,
    tooltip: "Web server and reverse proxy for traffic routing and delivery.",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section alt skills-section">
      <div className="skills-particles" aria-hidden="true">
        <span className="particle particle-1"></span>
        <span className="particle particle-2"></span>
        <span className="particle particle-3"></span>
        <span className="particle particle-4"></span>
        <span className="particle particle-5"></span>
        <span className="particle particle-6"></span>
      </div>

      <div className="container">
        <div className="section-heading">
          <h3>Stack & Skills</h3>
          <p className="section-subtitle">
            Ferramentas e tecnologias que uso para construir soluções em cloud,
            automação e infraestrutura.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div
              className="skill-card skill-card-icon tooltip-card"
              key={skill.name}
              title={skill.tooltip}
              data-tooltip={skill.tooltip}
            >
              <div className="skill-icon">{skill.icon}</div>
              <div className="skill-name">{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}