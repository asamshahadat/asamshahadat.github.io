import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { projectLabel, thumb } from '../../data/projects';

const ProjectCard = ({ project }) => {
  const image = project.images?.[0];
  const { pathname } = useLocation();
  const [thumbFailed, setThumbFailed] = useState(false);

  return (
    <li className="project-card">
      <Link to={`/portfolio/${project.id}`} state={{ fromList: pathname === '/portfolio' }}>
        <div className="project-card-image">
          {image && (
            <img
              src={thumbFailed ? image : thumb(image)}
              alt=""
              width="500"
              height="360"
              loading="lazy"
              decoding="async"
              onError={() => setThumbFailed(true)}
            />
          )}
        </div>
        <h3>{project.title}</h3>
        <p>
          {project.industry}
          <br />
          {projectLabel(project)}
        </p>
      </Link>
    </li>
  );
};

export default ProjectCard;
