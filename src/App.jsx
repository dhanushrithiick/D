import React from 'react'
import "./stylesheet/App.css"
import ProjectCard from './components/projectCard'
const App = () => {

const project = {
    name: "Sri Eshwar Toastmasters Club",
    tags: ["Mern Stack", "Club Website"],
    desc: "Platform to showcase the club’s journey, history, and achievements. It introduces the team and helps members connect better with the community.",
    imgSrc: "/images/Mockup.jpg",
    urlIcon: "/images/open_in_new_24dp_1A0056_FILL0_wght400_GRAD0_opsz24.svg"
  };


  return (
    <div className='container'>
      <nav>
        <p className='nav-name'>Dhanush Rithiick R</p>
        <button className='nav-button' onClick={() => window.open('https://www.linkedin.com/in/dhanushrithiick', '_blank')}>Get In Touch</button>
      </nav>

      <div className="HS">
        <div className="HS-name-container">
          <p className="HS-name">Hey, I’m Dhanush</p>
          <img src='/images/winking-face_1f609.png' className='HS-Wink'/>
        </div>
        
        <p className='HS-desc'>I create web experiences that turn ideas into real-world impact. I also love sharing stories, connecting with people, and inspiring through public speaking.</p>
        <div className="HS-socials-container">

          <div className="HS-socials" onClick={() => window.open('https://www.linkedin.com/in/dhanushrithiick', '_blank')}>
            <img className="HS-socials-ICON" src="/images/LinkedIn_icon.svg.webp"/>
            <p className="HS-socials-name">LinkedIn</p>
          </div>

          <div className="HS-socials" onClick={() => window.open('https://github.com/dhanushrithiick', '_blank')}>
            <img className="HS-socials-ICON" src="/images/github-white-icon.webp"/>
            <p className="HS-socials-name">Github</p>
          </div>

          <div className="HS-socials"  onClick={() => window.location.href = 'mailto:dhanushrithiick@gmail.com'}>
            <img className="HS-socials-ICON" src="/images/Gmail_icon_(2020).svg.png"/>
            <p className="HS-socials-name">dhanushrithiick@gmailcom</p>
          </div>
        </div>
      </div>
    
      <div className="projects">
        <ProjectCard 
        name={project.name}
        tags={project.tags}
        desc={project.desc}
        imgSrc={project.imgSrc}
        urlIcon={project.urlIcon}
      />
      </div>
    
    <div className="getInTouch">
      <div className='getInTouch-container'>
        <p className='getInTouch-header'>Get In Touch</p>
        <p className='getInTouch-desc'>I am always open to new ideas, opportunities and collaborations. Feel free to reach out to me for any queries or just to say hi.<span className='highlight-text'> Most available on LinkedIn and Email.</span></p>
        <div className="HS-socials-container">

          <div className="HS-socials" onClick={() => window.open('https://www.linkedin.com/in/dhanushrithiick', '_blank')}>
            <img className="HS-socials-ICON" src="/images/LinkedIn_icon.svg.webp"/>
            <p className="HS-socials-name">LinkedIn</p>
          </div>

          <div className="HS-socials" onClick={() => window.open('https://github.com/dhanushrithiick', '_blank')}>
            <img className="HS-socials-ICON" src="/images/github-white-icon.webp"/>
            <p className="HS-socials-name">Github</p>
          </div>

          <div className="HS-socials"  onClick={() => window.location.href = 'mailto:dhanushrithiick@gmail.com'}>
            <img className="HS-socials-ICON" src="/images/Gmail_icon_(2020).svg.png"/>
            <p className="HS-socials-name">dhanushrithiick@gmailcom</p>
          </div>
        </div>
      </div>
    </div>



    
    </div>



    
  )
}

export default App