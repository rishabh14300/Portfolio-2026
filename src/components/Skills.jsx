import React from 'react'
import { skillsData } from '../data/skillsData'
import '../css/Skills.css'

const Skills = () => {
  // Organize skills by category
  const skillCategories = {
    'Frontend': ['HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'React.js', 'Next.js', 'Redux', 'TypeScript'],
    'Backend': ['Node.js', 'Express.js', 'Java', 'MongoDB'],
    'Tools': ['Shopify']
  }

  return (
    <section id="skills" className="skills-section">
      <div className="container skills-container">
        <div className='skills-header' data-aos="fade-up">
          <h2 className="skills-title">Skills & Technologies</h2>
          <p className="skills-subtitle">Tools and technologies I work with</p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skillsData.map((skill, index) => {
            const IconComponent = skill.icon
            return (
              <div key={index} className="skill-item" data-aos="zoom-in" data-aos-delay={index * 50}>
                <div className="skill-icon">
                  <IconComponent size={40} color={skill.color} />
                </div>
                <p className="skill-name">{skill.name}</p>
              </div>
            )
          })}
        </div>

        {/* Skills by Category Section */}
        <div className='skills-categories'>
          {Object.entries(skillCategories).map(([category, skills], catIndex) => (
            <div key={category} className='skill-category' data-aos="fade-up" data-aos-delay={catIndex * 150}>
              <h3 className='skill-category-title'>{category}</h3>
              <div className='skill-category-list'>
                {skills.map((skillName, index) => (
                  <span key={index} className='skill-tag'>{skillName}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills