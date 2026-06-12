const references = [
  {
    name: "Ruby East",
    company: "One's Image",
    position: "Owner",
    testimonial:
      "Jessi consistently delivered high-quality work."
  },
  {
    name: "Susana Correia",
    company: "Oh-asis",
    position: "Owner",
    testimonial:
      "Excellent teamwork and problem-solving skills."
  }
];

function References() {
  return (
    <div className="page">
        <br></br>
      <h1>References</h1>

      {references.map((ref, index) => (
        <div key={index} className="card">

          <h3>{ref.name}</h3>

          <p>
            {ref.position} at {ref.company}
          </p>

          <blockquote>
            "{ref.testimonial}"
          </blockquote>

        </div>
      ))}
    </div>
  );
}

export default References;