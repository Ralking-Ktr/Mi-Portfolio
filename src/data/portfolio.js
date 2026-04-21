const portfolio = {
  nombre: "Tu Nombre",
  profesion: "Desarrollador Web",
  descripcion: "Breve descripción tuya...",
  foto: "/src/assets/hero.png", // tu foto
  contacto: {
    email: "tuemail@gmail.com",
    linkedin: "https://linkedin.com/in/tuusuario",
    github: "https://github.com/tuusuario",
    whatsapp: "5493512345678"
  },
  proyectos: [
    {
      id: 1,
      titulo: "Proyecto 1",
      descripcion: "Descripción del proyecto",
      tecnologias: ["React", "CSS"],
      link: "https://github.com/tuusuario/proyecto1"
    },
    {
      id: 2,
      titulo: "Proyecto 2",
      descripcion: "Descripción del proyecto",
      tecnologias: ["HTML", "JavaScript"],
      link: "https://github.com/tuusuario/proyecto2"
    },
    {
      id: 3,
      titulo: "Proyecto 3",
      descripcion: "Descripción del proyecto",
      tecnologias: ["React", "Tailwind"],
      link: "https://github.com/tuusuario/proyecto3"
    }
  ]
}

export default portfolio