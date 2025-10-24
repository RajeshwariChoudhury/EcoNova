import "./BlogNews.css";

export default function BlogNews() {
  const posts = [
    {
      title: "5 Simple Ways to Reduce Household Waste",
      image: "/blog-waste.jpg",
      summary: "Learn how small changes in your daily routine can help reduce the waste your home produces every day.",
      link: "#"
    },
    {
      title: "EcoNova Tree Plantation Drive 2025",
      image: "/blog-plantation.jpg",
      summary: "EcoNova volunteers planted 10,000 trees in Hyderabad—here’s how it happened and what’s next.",
      link: "#"
    },
    {
      title: "The Future of Plastic Alternatives in India",
      image: "/blog-plastic.jpg",
      summary: "We explore promising biodegradable materials that can replace plastic in everyday use.",
      link: "#"
    }
  ];

  return (
    <section className="blog" id="blog">
      <h2 className="blog-title">Latest from Our Blog</h2>
      <div className="blog-grid">
        {posts.map((post, index) => (
          <div className="blog-card" key={index}>
            <img src={post.image} alt={post.title} />
            <h3>{post.title}</h3>
            <p>{post.summary}</p>
            <a href={post.link} className="read-more">Read More</a>
          </div>
        ))}
      </div>
    </section>
  );
}
