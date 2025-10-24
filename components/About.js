import "./About.css";

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-text">
          <h2>About EcoNova</h2>
          <p>
            At EcoNova India Foundation, we believe that sustainable living is not just a choice—it's a necessity. 
            Our mission is to empower communities through green initiatives such as tree plantation drives, 
            waste management education, and renewable energy adoption.
          </p>
          <p>
            We work with local volunteers, schools, and businesses to create a greener tomorrow. 
            Together, we're reducing our carbon footprint and restoring nature's balance, one step at a time.
          </p>
        </div>
        <div className="about-image">
          <img src="/about-eco.jpg" alt="EcoNova mission in action" />
        </div>
      </div>
    </section>
  );
}
