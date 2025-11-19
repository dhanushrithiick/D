import React from 'react';
import '../stylesheet/projectCard.css';

const ProjectCard = ({ name, tags, desc, imgSrc, urlIcon }) => {
  return (
    <div className='project-card'>
      <div className="project-header">
        <p className='project-name'>{name}</p>
        <div className='project-url'onClick={() => window.open('https://srieshwartoastmastersclub.vercel.app/', '_blank')}>
           <img src="/images/open_in_new_24dp_1A0056_FILL0_wght300_GRAD0_opsz24.svg" className='project-url-icon' alt="Open Link" />
        </div>
      </div>

      <div className="project-tags">
        {tags.map((tag, index) => (
          <div key={index} className='project-tag'>{tag}</div>
        ))}  
      </div>

      <div className='project-desc'>
        {desc}
      </div>
      
      <img src={imgSrc} className='project-img' alt={name} />
    </div>
  );
};

export default ProjectCard;
