import { featuredProjects } from './projects'

export function ProjectCards({ wall = false }: { wall?: boolean }) {
  return (
    <nav className={wall ? 'project-wall' : 'featured-work'} aria-label="Featured GitHub projects">
      {featuredProjects.map(project => (
        <a key={project.url} href={project.url} target="_blank" rel="noopener noreferrer">
          <img src={project.image} alt="" />
          {!wall && <small>{project.category}</small>}
          <strong>{project.title}</strong>
          {!wall && <p>{project.description}</p>}
          <span>GitHub ↗<span className="sr-only"> (new tab)</span></span>
        </a>
      ))}
    </nav>
  )
}
