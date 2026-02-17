export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'PCB Board Design and Fabrication',
      description: 'Designed a basic security system using LDR, Buzzer, Resistor, and custom PCB Board. Fabricated at KIOT Idea Lab. (Technologies: LDR, Buzzer, Resistor, PCB Design)',
      videoLink: '/pcb.mp4'
    },
    {
      id: 2,
      title: 'Smart Home Automation System using IoT',
      description: 'Developed an IoT-based home automation system that allows users to control appliances remotely via a mobile app. (Technologies: Arduino IDE, ESP32, Telegram Bot, 3D Printing)',
      videoLink: '/iot.mp4'
    },
    {
      id: 3,
      title: 'Responsive Landing Page Design',
      description: 'Created and developed an attractive, user-friendly landing page optimized for conversions and mobile responsiveness. (Technologies: HTML, CSS, JavaScript)',
      link: 'https://praveenvgr07.github.io/landing-page/'
    },
    {
      id: 4,
      title: 'Basic Swiggy Login and Register Process',
      description: 'Implemented a backend login and registration system using Node.js and MySQL, mimicking the basic Swiggy authentication flow. (Technologies: Node.js, MySQL, Backend)',
      link: 'https://basic-node-js-project.onrender.com/'
    },
    {
      id: 5,
      title: 'Air Quality Monitoring Application for Public Health',
      description: 'Real-time air quality monitoring with interactive maps and AI-driven agricultural insights. Features include location search, global map exploration, and detailed environmental data analysis. (Technologies: React, API Integration, Maps, AI)',
      link: 'https://airquality-gamma.vercel.app/'
    }
  ]

  return (
    <section id="projects" className="projects">
      <h2>PROJECTS :</h2>
      <div className="project-list">
        <ol>
          {projects.map((project) => (
            <li
              key={project.id}
              className={(project.videoLink || project.link) ? 'clickable-project' : ''}
            >
              <div
                style={(project.videoLink || project.link) ? { cursor: 'pointer', display: 'flex', alignItems: 'center' } : {}}
                onClick={() => {
                  if (project.videoLink) window.open(project.videoLink, '_blank')
                  else if (project.link) window.open(project.link, '_blank')
                }}
              >
                <span>
                  <strong>{project.title}</strong> - {project.description}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
