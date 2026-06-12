import projects from "../data/projects";

function Projects() {
  return (
    <div>
        <br></br>
      <h1>My Projects</h1>

      {projects.map((project) => (
        <div key={project.id} style={{ marginBottom: "20px" }}>
          
          <h2>{project.title}</h2>

          <img
            src={project.image}
            alt={project.title}
            width="200"
          />

          <p>{project.description}</p>
          <p><strong>Completed:</strong> {project.date}</p>

        </div>
      ))}
    </div>
  );
}

export default Projects;