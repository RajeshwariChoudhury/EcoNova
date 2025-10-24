import "./Features.css";

export default function Features() {
  const features = [
    {
      title: "Area Waste Mapping",
      image: "/area-map.png",
      description:
        "Localities are divided into zones with capacity limits for different types of waste like biodegradable and plastic."
    },
    {
      title: "Waste Limit Forecasting",
      image: "/forecast.jpg",
      description:
        "Predict when an area's waste capacity will be reached using past data trends and smart analytics."
    },
    {
      title: "Industry Recyclable Needs",
      image: "/industry.jpg",
      description:
        "List of industries requiring recyclable products along with their demands and contact info."
    },
    {
      title: "User Complaint System",
      image: "/complaint.jpg",
      description:
        "Citizens can report waste mismanagement, full bins, and request new services in their area."
    }
  ];

  return (
    <section className="features" id="features">
      <h2 className="features-title">Features We Provide</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <img src={feature.image} alt={feature.title} />
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
