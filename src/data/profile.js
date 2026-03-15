import terraformImg from "../assets/thumb-terraform.jpg";
import dockerImg from "../assets/thumb-docker.jpg";
import vaultImg from "../assets/thumb-vault.jpg";

export const profile = {
  name: "Alisson Gomes Souza",
  title: "Infrastructure Engineer | DevOps | SRE",
  tagline:
    "Construindo infraestrutura confiável na nuvem e aventuras memoráveis na mesa de RPG.",
  about: `
Sou um profissional de infraestrutura com foco em cloud, automação, containers e confiabilidade.
Trabalho com tecnologias como AWS, Terraform, Docker e Kubernetes, buscando sempre criar soluções
mais simples, escaláveis e sustentáveis.

Fora do trabalho, sou apaixonado por RPG de mesa, especialmente D&D, além de videogames e projetos
pessoais que misturam tecnologia, criatividade e storytelling.
`,
  skills: [
    "AWS",
    "Terraform",
    "Terragrunt",
    "Docker",
    "Kubernetes",
    "GitHub Actions",
    "Jenkins",
    "Linux",
    "Datadog",
    "Nginx",
  ],
  projects: [
    {
      title: "AWS Infra com Terraform",
      description:
        "Provisionamento de infraestrutura na AWS com módulos reutilizáveis e boas práticas de Infrastructure as Code.",
      stack: ["Terraform", "AWS", "Terragrunt"],
      image: terraformImg,
      github: "https://github.com/seuusuario/projeto1",
    },
    {
      title: "Deploy de Sites com Docker",
      description:
        "Estrutura para build e deploy de sites estáticos usando Docker e CI/CD.",
      stack: ["Docker", "Nginx", "GitHub Actions"],
      image: dockerImg,
      github: "https://github.com/seuusuario/projeto2",
    },
    {
      title: "Vault + PostgreSQL",
      description:
        "Integração com HashiCorp Vault para gerenciamento seguro de credenciais.",
      stack: ["Vault", "PostgreSQL", "Python"],
      image: vaultImg,
      github: "https://github.com/seuusuario/projeto3",
    },
  ],
  hobbies: {
    rpg: [
      "Dungeon Master de D&D 5e",
      "Criação de campanhas e aventuras",
      "Uso de Foundry VTT para sessões online",
    ],
    games: [
      "RPGs e ARPGs",
      "Diablo",
      "Games com progressão, build e narrativa",
    ],
  },
  contact: {
    email: "alisson.gomes.as@gmail.com",
    github: "https://github.com/alissong",
    linkedin: "https://www.linkedin.com/in/alissongsouza/",
  },
};