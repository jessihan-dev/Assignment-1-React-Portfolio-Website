const services = [
  {
    title: "Web Development",
    description:
      "Modern responsive websites using React."
  },
  {
    title: "Mobile Development",
    description:
      "Cross-platform mobile applications."
  },
  {
    title: "Database Design",
    description:
      "SQL and NoSQL database solutions."
  }
];

function Services() {
  return (
    <div className="page">
        <br></br>
      <h1>Services</h1>

      {services.map((service, index) => (
        <div key={index} className="card">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Services;