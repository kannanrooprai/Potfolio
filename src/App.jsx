export default function App() {
  return (
    <>
      {/* HERO */}
      <div className="hero">
        <div className="wrap">
          <div className="nav">
            <div className="brand"><span className="spark">✦</span> Kannan</div>
            <div className="navlinks">
              <a href="#about">About me</a>
              <a href="#experience">Resume</a>
              <a href="#projects">Work</a>
              <a className="pill-btn" href="#contact">Get in touch!</a>
            </div>
          </div>
        </div>

        <div className="hero-inner">
          <div className="wrap" style={{ position: 'relative' }}>
            <div className="ghost-text">
              PORTFOLIO<br />PORTFOLIO<br />PORTFOLIO<br />PORTFOLIO
            </div>
            <span className="star s1">✦</span>
            <span className="star s2">✦</span>
            <h1 className="hero-title">PORTFOLIO</h1>
            <div style={{ display: 'flex', gap: 60, flexWrap: 'wrap', alignItems: 'flex-start', marginTop: 10 }}>
              <div className="hero-photo-block"><span className="avatar-k">K</span></div>
              <div>
                <div className="hero-links">
                  LI: <b>/kannan-rooprai</b><br />
                  GH: <b>/kannanrooprai</b><br />
                  MAIL: <b>renuroopai1981k@gmail.com</b>
                </div>
                <p className="hero-bio">
                  I love data, systems, and anything that turns a messy problem into a clean model.
                  I approach work in a rational, structured way and go for the simplest solution that
                  actually holds up.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-bar">
          <div className="scroll-btn">Scroll<br />down</div>
        </div>
      </div>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="wrap about-grid">
          <div>
            <h2 className="hello">Hello,<br />I'm Kannan!</h2>
            <p className="about-text">
              I'm a B.E. Computer Science graduate from Chitkara University with a Google Data Analytics
              certification and hands-on experience across SQL, Python, and predictive modeling. I like
              turning unstructured problems — job descriptions, grading workflows, booking systems — into
              measurable products that ship. Based in Nangal, Punjab, currently open to Business Analyst /
              Data Analyst roles.
            </p>
            <a
              className="linkedin-pill"
              href="https://www.linkedin.com/in/kannan-rooprai-802949288/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="ico">in</span> linkedin.com/in/kannan-rooprai
            </a>
          </div>

          <div className="portrait-wrap">
            <span className="tag-float">B.E. CSE</span>
            <span className="tag-float right">Data Analytics Certified</span>
            <div className="portrait-box">
              <div className="portrait-ghost">RESUME<br />RESUME</div>
              <div className="portrait-circle">K</div>
            </div>
            <div className="contact-card">
              <h3>Contact</h3>
              <div className="row"><span className="dot">◆</span> Nangal, Punjab, India</div>
              <div className="row"><span className="dot">◆</span> renuroopai1981k@gmail.com</div>
              <div className="row"><span className="dot">◆</span> +91 62844 84051</div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education">
        <div className="wrap">
          <h2 className="sec-title">Education</h2>
          <div className="timeline">
            <div className="tl-item">
              <div className="tl-year">2022 — 2026</div>
              <div className="tl-title">B.E. Computer Science Engineering</div>
              <div className="tl-sub">Chitkara University, Rajpura, Punjab</div>
            </div>
            <div className="tl-item">
              <div className="tl-year">2025</div>
              <div className="tl-title">Google Data Analytics Certification</div>
              <div className="tl-sub">SQL, Python, Tableau, Data Cleaning &amp; Visualization</div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE + ACTIVITIES */}
      <section className="exp-wrap" id="experience">
        <div className="wrap exp-grid">
          <div>
            <div className="activities-inner" id="projects">
              <h2 className="sec-title">Activities</h2>
              <div className="timeline">
                <div className="tl-item">
                  <div className="tl-year">2025</div>
                  <div className="tl-title">MediSched — Doctor Appointment Booking</div>
                  <div className="tl-sub">
                    Operations Analyst — cut patient wait times by 25%, no-shows by 15% via a real-time
                    availability tracker built on 200+ booking records.
                  </div>
                </div>
                <div className="tl-item">
                  <div className="tl-year">2025</div>
                  <div className="tl-title">GradeEase — Grading &amp; Assignment System</div>
                  <div className="tl-sub">
                    Business Analyst / System Designer — role-based workflows for 3 stakeholder types,
                    ML at-risk flagging, 40% less grading friction.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="exp-card">
              <h2 className="sec-title">Experience</h2>
              <div className="exp-item">
                <div className="exp-year">2025</div>
                <div className="exp-title">Product Analyst / Data Lead</div>
                <div className="exp-sub">SkillLens — AI-powered resume analyzer<br />Copyright filed, Govt. of India</div>
              </div>
              <div className="exp-item">
                <div className="exp-year">2025</div>
                <div className="exp-title">Business Analyst / System Designer</div>
                <div className="exp-sub">GradeEase — grading &amp; assignment platform</div>
              </div>
              <div className="exp-item">
                <div className="exp-year">2024</div>
                <div className="exp-title">Operations Analyst</div>
                <div className="exp-sub">MediSched — appointment booking platform</div>
              </div>
              <div className="exp-tags">
                <span className="exp-tag">#Analytical</span>
                <span className="exp-tag">#DataDriven</span>
                <span className="exp-tag">#Communication</span>
                <span className="exp-tag">#DetailOriented</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-wrap">
        <div className="wrap">
          <h2 className="sec-title" style={{ color: 'var(--black)' }}>Technical skills</h2>
          <div className="skills-grid">
            <div className="skill-block">
              <h4>Data &amp; Analytics</h4>
              <div className="icon-row">
                <div className="icon-chip">SQL</div>
                <div className="icon-chip">PY</div>
                <div className="icon-chip">XLS</div>
                <div className="icon-chip">SNS</div>
              </div>
              <div className="chip-list">
                <span className="chip">Pandas / NumPy</span>
                <span className="chip">Excel — Pivot / VLOOKUP / Power Query</span>
                <span className="chip">Matplotlib / Seaborn</span>
                <span className="chip">Regression Analysis</span>
                <span className="chip">Predictive Modeling</span>
                <span className="chip">Hypothesis &amp; A/B Testing</span>
              </div>
            </div>
            <div className="skill-block">
              <h4>Web &amp; Business Analysis</h4>
              <div className="basic-list">
                Basic knowledge of:
                <div className="row2">
                  <div>JavaScript<br />React.js</div>
                  <div>Node.js<br />MongoDB</div>
                </div>
              </div>
              <div className="chip-list">
                <span className="chip">Requirement Mapping</span>
                <span className="chip">Process / Workflow Design</span>
                <span className="chip">Role-Based Access Systems</span>
                <span className="chip">Stakeholder Communication</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LANGUAGE + HOBBIES */}
      <section className="skills-wrap" style={{ paddingTop: 0 }}>
        <div className="wrap bottom-grid">
          <div>
            <h2 className="sec-title" style={{ color: 'var(--black)', fontSize: 30 }}>Language</h2>
            <div className="lang-row">
              <div className="lang-item"><b>English</b><span>Fluent</span></div>
              <div className="lang-item"><b>Hindi</b><span>Fluent</span></div>
              <div className="lang-item"><b>Punjabi</b><span>Native</span></div>
            </div>
          </div>
          <div>
            <h2 className="sec-title" style={{ color: 'var(--black)', fontSize: 30 }}>Hobbies &amp; Interests</h2>
            <div className="hobby-row">
              <div className="hobby-item"><div className="hobby-ico">📊</div><span>Competitive exam prep</span></div>
              <div className="hobby-item"><div className="hobby-ico">♟</div><span>Chess</span></div>
              <div className="hobby-item"><div className="hobby-ico">🏏</div><span>Cricket</span></div>
              <div className="hobby-item"><div className="hobby-ico">💻</div><span>Building side projects</span></div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact">
        built by <b>Kannan</b> — Nangal, Punjab — reachable via LinkedIn, GitHub, or email
      </footer>
    </>
  )
}
