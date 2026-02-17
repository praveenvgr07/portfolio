

export default function Skills() {


  const languages = [
    {
      name: 'Python',
      proficiency: 40,
      level: 'Beginner-Intermediate',
      description: 'Working knowledge of Python basics with experience in numpy and pandas libraries for data manipulation.',
      experience: 'Used in InternPe internship for data analysis and automation tasks'
    },
    {
      name: 'JavaScript',
      proficiency: 40,
      level: 'Beginner-Intermediate',
      description: 'Understanding of JavaScript fundamentals and DOM manipulation. Focused on core JavaScript concepts.',
      experience: 'Built this portfolio and web applications using DOM manipulation'
    },
    {
      name: 'React.js',
      proficiency: 40,
      level: 'Beginner-Intermediate',
      description: 'Learning React fundamentals including components, props, and basic state management.',
      experience: 'Used to build this portfolio website, currently expanding React knowledge'
    },
    {
      name: 'HTML & CSS',
      proficiency: 90,
      level: 'Advanced',
      description: 'Expert in semantic HTML5 and modern CSS3 including Flexbox, Grid, animations, and responsive design.',
      experience: 'Created multiple responsive websites and landing pages'
    },
    {
      name: 'C Programming',
      proficiency: 70,
      level: 'Intermediate',
      description: 'Solid understanding of C fundamentals, pointers, memory management, and data structures.',
      experience: 'Academic coursework and data structure implementations'
    },
    {
      name: 'C++ Programming',
      proficiency: 65,
      level: 'Intermediate',
      description: 'Knowledge of OOP concepts, STL, and basic C++ programming.',
      experience: 'Academic projects and competitive programming practice'
    },
    {
      name: 'Node.js',
      proficiency: 50,
      level: 'Intermediate',
      description: 'Basic understanding of Node.js runtime, npm package management, and development tools.',
      experience: 'Used for development environment and build tools in this project'
    }
  ]

  const softSkills = [
    { name: 'Teamwork', proficiency: 85, level: 'Advanced', description: 'Strong collaboration skills working in team environments' },
    { name: 'Leadership', proficiency: 80, level: 'Advanced', description: 'Experience leading projects and mentoring peers' },
    { name: 'Problem-solving', proficiency: 90, level: 'Expert', description: 'Analytical thinking and creative solution development' },
    { name: 'Time management', proficiency: 85, level: 'Advanced', description: 'Efficient task prioritization and deadline management' },
    { name: 'Adaptability', proficiency: 88, level: 'Advanced', description: 'Quick learner, comfortable with new technologies and challenges' }
  ]

  const tools = [
    { name: 'Git & GitHub', proficiency: 60, level: 'Intermediate', description: 'Version control basics, committing, pushing, and basic collaboration' },
    { name: 'Visual Studio Code', proficiency: 65, level: 'Intermediate', description: 'Comfortable using VS Code for development with basic extensions' },
    { name: 'MySQL', proficiency: 35, level: 'Beginner', description: 'Basic understanding of database concepts and simple queries' },
    { name: 'Arduino IDE', proficiency: 40, level: 'Beginner-Intermediate', description: 'Basic IoT development and hardware programming experience' },
    { name: 'Vite', proficiency: 35, level: 'Beginner', description: 'Basic familiarity with modern build tool used in this portfolio project' }
  ]



  const renderSkillList = (skillsArray) => (
    <ul>
      {skillsArray.map((skill, idx) => (
        <li
          key={idx}

          className="skill-item"
        >
          {skill.name}
        </li>
      ))}
    </ul>
  )

  return (
    <section id="skills" className="skills">
      <h2>TECHNICAL SKILLS :</h2>

      <div className="skills">
        <h3>Languages & Frameworks:</h3>
        {renderSkillList(languages)}
      </div>

      <div className="skills">
        <h3>SOFT SKILLS :</h3>
        {renderSkillList(softSkills)}
      </div>

      <div>
        <h3>Tools & Technologies:</h3>
        {renderSkillList(tools)}
      </div>


    </section>
  )
}
