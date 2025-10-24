"use client";

import "./Testimonials.css";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Anjali Sharma",
      feedback:
        "Volunteering with EcoNova changed my perspective. It feels amazing to be part of real environmental change."
    },
    {
      name: "Ravi Kumar",
      feedback:
        "As a donor, I appreciate the transparency. I can see exactly where my support goes—and it’s truly impactful!"
    },
    {
      name: "Sneha Joshi",
      feedback:
        "EcoNova’s eco-education sessions in schools are brilliant. My students loved them and learned so much!"
    }
  ];

  return (
    <section className="testimonials" id="testimonials">
      <h2>What People Are Saying</h2>
      <div className="testimonials-container">
        <div className="testimonial-cards">
          {testimonials.map((t, index) => (
            <div className="testimonial-card" key={index}>
              <p className="feedback">“{t.feedback}”</p>
              <p className="name">— {t.name}</p>
            </div>
          ))}
        </div>
        <div className="testimonial-video">
          <iframe
            src="https://www.youtube.com/embed/KQrrPjZ-Dw4"
            title="Testimonial Video"
            width="100%"
            height="300"
            style={{ borderRadius: "12px" }}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}
