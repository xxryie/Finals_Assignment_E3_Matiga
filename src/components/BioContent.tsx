import profilePic from '../assets/profile.jpg'

export default function BioContent() {
  return (
    <section className="section">
      <div className="container">
        <div className="bio">
          <div className="bio__image-wrapper">
            <div className="bio__image">
              <img src={profilePic} alt="Xyrylle Claire Matiga" />
            </div>
          </div>
          <div className="bio__content">
            <h2>About Me</h2>
            <ul className="bio__details">
              <li><strong>Age:</strong> 22 years old</li>
              <li><strong>Birthday:</strong> August 30, 2004</li>
              <li><strong>Degree:</strong> BSIT (3rd Year)</li>
              <li><strong>School:</strong> Lyceum of Alabang</li>
              <li><strong>Location:</strong> Las Piñas City, Metro Manila</li>
            </ul>
            <p>
              I am Xyrylle Claire L. Matiga, a dedicated 3rd year BSIT student at
              Lyceum of Alabang. I have a passion for technology and design,
              focusing on building clean, user-friendly web applications.
            </p>
            <div className="bio__stats">
              <div>
                <div className="bio__stat-value">3rd</div>
                <div className="bio__stat-label">Year</div>
              </div>
              <div>
                <div className="bio__stat-value">BSIT</div>
                <div className="bio__stat-label">Course</div>
              </div>
              <div>
                <div className="bio__stat-value">LP</div>
                <div className="bio__stat-label">City</div>
              </div>
            </div>
          </div>
        </div>

        <div className="section__header">
          <span className="section__label">Expertise</span>
          <h2 className="section__title">Skills & Technologies</h2>
        </div>
        <div className="skills-grid">
          <div className="skill-tag">HTML / CSS</div>
          <div className="skill-tag">Java</div>
          <div className="skill-tag">Python</div>
          <div className="skill-tag">VB .Net</div>
          <div className="skill-tag">UI/UX</div>
        </div>
      </div>
    </section>
  )
}
