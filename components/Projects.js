import "./Projects.css";

export default function Projects() {
  const initiatives = [
    {
      title: "Tree Plantation Drives",
      image: "/plantation.jpeg",
      description: "We organize large-scale tree planting events to restore green cover and combat climate change."
    },
    {
      title: "Clean Water Campaign",
      image: "/clean-water.jpg",
      description: "Bringing safe drinking water to underprivileged communities through eco-friendly filtration systems."
    },
    {
      title: "Renewable Energy Awareness",
      image: "/solar.jpg",
      description: "Promoting the use of solar panels and educating households on clean energy alternatives."
    },
    {
      title: "Eco-Education in Schools",
      image: "/eco-education.jpg",
      description: "Introducing children to environmental responsibility through hands-on workshops and programs."
    }
  ];

  return (
    <section className="projects" id="projects">
      <h2 className="projects-title">Our Green Initiatives</h2>
      <div className="projects-grid">
        {initiatives.map((item, index) => (
          <div className="project-card" key={index}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
