export function Symbols() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="0"
      height="0"
      style={{ position: 'absolute' }}
      aria-hidden="true"
    >
      <symbol id="arrow" viewBox="0 0 24 24">
        <path d="M4 12h16m-7-7 7 7-7 7" />
      </symbol>
      <symbol id="down" viewBox="0 0 24 24">
        <path d="m6 9 6 6 6-6" />
      </symbol>
      <symbol id="date" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M3 10h18M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2" />
      </symbol>
      <symbol id="close" viewBox="0 0 24 24">
        <path d="m5 5 14 14m0-14L5 19" />
      </symbol>
      <clipPath id="petal" clipPathUnits="objectBoundingBox">
        <path d="M.005 .48C.016 .245 .212 .034 .466 .006C.7 -.02 .98 .108 .995 .402C1.01 .642 .888 .91 .627 .98C.37 1.05 -.014 .86 .005 .48Z" />
      </clipPath>
    </svg>
  )
}

export function Rays() {
  return (
    <svg className="rays" viewBox="0 0 135 120" aria-hidden="true">
      <path
        d="M15 66Q16 32 25 8M45 79Q65 44 87 28M68 105Q94 92 126 92"
        fill="none"
        stroke="#ffbf13"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Loop() {
  return (
    <svg className="loop" viewBox="0 0 245 138" aria-hidden="true">
      <path
        d="M7 99C36 120 62 108 88 93L166 49A21 21 0 0 0 145 12L110 32C75 52 83 88 124 105Q172 128 237 121"
        fill="none"
        stroke="#3979c4"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Bloom() {
  return (
    <svg className="bloom" viewBox="0 0 100 100" aria-hidden="true">
      <g fill="#f35d51">
        <rect x="40" width="20" height="100" rx="10" />
        <rect x="40" width="20" height="100" rx="10" transform="rotate(45 50 50)" />
        <rect x="40" width="20" height="100" rx="10" transform="rotate(90 50 50)" />
        <rect x="40" width="20" height="100" rx="10" transform="rotate(135 50 50)" />
      </g>
    </svg>
  )
}

export function Hero() {
  return (
    <div className="wrap hero">
      <div className="intro">
        <h1>
          Every mind
          <br />
          deserves to
          <br />
          <em>
            thrive.
            <svg viewBox="0 0 265 20" aria-hidden="true">
              <path fill="#ffc62b" d="M3 15Q94 -9 239 7Q270 11 259 15Q108 7 7 20Q-2 20 3 15" />
            </svg>
          </em>
        </h1>
        <p>
          We bring people together through education, mentorship and advocacy to build a more neuroinclusive
          Singapore.
        </p>
        <div className="actions">
          <a className="btn" href="#about">
            Our mission{' '}
            <svg className="icon">
              <use href="#arrow" />
            </svg>
          </a>
          <a className="btn outline" href="#events">
            <svg className="icon">
              <use href="#date" />
            </svg>
            Explore events
          </a>
        </div>
      </div>
      <div className="portrait">
        <img
          src="/Assets/workshop.webp"
          alt="A participant sketching on a worksheet at ION Singapore’s Neurodesign Roundtable"
        />
        <Rays />
        <Loop />
        <Bloom />
      </div>
    </div>
  )
}

export function Programmes({ active }) {
  return (
    <>
      <section className="wrap pillars" id="pillars" aria-label="Our work">
        <a
          className="blue"
          href="#education"
          aria-current={active === 'education' || undefined}
          aria-controls="education"
          aria-expanded={active === 'education'}
        >
          <svg className="art" viewBox="0 0 80 74" aria-hidden="true">
            <path fill="#72aff3" d="M6 22q17-6 33 8l1 37Q22 56 6 61Z" />
            <path fill="#3777cf" d="M74 22q-17-6-35 8l1 37q17-11 34-6Z" />
            <path fill="#fff" d="M13 16q17 0 26 12Q52 16 67 16v37Q50 53 39 64 28 53 13 53Z" />
            <g stroke="#225695">
              <path d="M39 28v36M19 28l12 5m-12 5 12 5m16-9 12-6m-12 16 12-6" />
            </g>
            <path stroke="#397ad1" d="M39 4v11m-13-7 4 7m22-7-4 7" />
          </svg>
          <h2>Education</h2>
          <p>Workshops and awareness</p>
          <svg className="icon diagonal">
            <use href="#arrow" />
          </svg>
        </a>
        <a
          className="green"
          href="#mentorship"
          aria-current={active === 'mentorship' || undefined}
          aria-controls="mentorship"
          aria-expanded={active === 'mentorship'}
        >
          <svg className="art" viewBox="0 0 80 74" aria-hidden="true">
            <path fill="#56b389" d="M5 63a22 22 0 0 1 44 0Z" />
            <circle fill="#278260" cx="26" cy="31" r="10" />
            <path fill="#218363" d="M37 63a19 19 0 0 1 38 0Z" />
            <circle fill="#6dc49b" cx="56" cy="35" r="9" />
            <path fill="white" stroke="#226b56" d="M44 21C22 14 45 -6 54 12q5 10-10 17Z" />
            <path stroke="#226b56" d="M42 14h.1m5 0h.1" />
          </svg>
          <h2>Mentorship</h2>
          <p>Guidance and peer support</p>
          <svg className="icon diagonal">
            <use href="#arrow" />
          </svg>
        </a>
        <a
          className="yellow"
          href="#community"
          aria-current={active === 'community' || undefined}
          aria-controls="community"
          aria-expanded={active === 'community'}
        >
          <svg className="art" viewBox="0 0 80 74" aria-hidden="true">
            <circle cx="40" cy="15" r="11" fill="#ffb400" />
            <circle cx="15" cy="36" r="9" fill="#ed901d" />
            <circle cx="65" cy="36" r="9" fill="#ef9120" />
            <path fill="#ffbf18" d="M11 53Q25 37 34 31q6-5 12 0l23 22-28 15Z" />
            <path stroke="#9e5816" d="M5 51q9 21 35 12 25 9 35-12M28 52l12 11 12-11M12 16l7 5m49-5-7 5" />
          </svg>
          <h2>Community</h2>
          <p>Gatherings and connections</p>
          <svg className="icon diagonal">
            <use href="#arrow" />
          </svg>
        </a>
        <a
          className="red"
          href="#policy"
          aria-current={active === 'policy' || undefined}
          aria-controls="policy"
          aria-expanded={active === 'policy'}
        >
          <svg className="art" viewBox="0 0 80 74" aria-hidden="true">
            <path fill="#ff8678" d="M16 10h32l13 13v44H16Z" />
            <path fill="white" stroke="#ad423e" d="M23 5h29l12 13v43H23Z" />
            <path stroke="#ad423e" d="M52 5v13h12M31 24h17m-17 9h23m-23 9h10" />
            <circle cx="58" cy="53" r="15" fill="#ed564c" />
            <path stroke="#fff" d="m51 53 5 5 9-10" />
          </svg>
          <h2>Policy</h2>
          <p>Advocacy for inclusive hiring</p>
          <svg className="icon diagonal">
            <use href="#arrow" />
          </svg>
        </a>
      </section>
      <div className="wrap programmes">
        <article id="education" className="blue" hidden={active !== 'education'}>
          <h3>Education and awareness</h3>
          <p>
            Hands-on workshops explore different ways of learning and working. We also recognise inclusive
            schools and workplaces through certification programmes and run national awareness campaigns.
          </p>
          <a href="#ion-training">See the workshop ↗</a>
        </article>
        <article id="mentorship" className="green" hidden={active !== 'mentorship'}>
          <h3>Support and mentorship</h3>
          <p>
            Workplace mentors help people explore career options and adjustments at work. Students can connect
            through buddy programmes and peer support networks.
          </p>
          <a href="#participate">Become a mentor ↗</a>
        </article>
        <article id="community" className="yellow" hidden={active !== 'community'}>
          <h3>Community engagement</h3>
          <p>
            Online forums, networking events and creative showcases bring neurominorities and allies together.
            Caregivers can also meet online once a month to share experiences.
          </p>
          <a href="#caregivers-circle">Visit Caregivers Circle ↗</a>
        </article>
        <article id="policy" className="red" hidden={active !== 'policy'}>
          <h3>Policy and advocacy</h3>
          <p>
            We bring caregivers’ perspectives to policy discussions, engage with legislators and work with
            employers to make hiring more inclusive.
          </p>
          <a href="#corporate">Partner with ION ↗</a>
        </article>
      </div>
    </>
  )
}

export function About() {
  return (
    <section className="wrap section" id="about">
      <div className="split">
        <div>
          <h2>Our mission</h2>
          <p className="lead">
            We want neurominorities in Singapore to have a say in how they learn, work and take part in
            community life.
          </p>
        </div>
        <div>
          <p>
            At the Institute of Neurodiversity Singapore, we bring people with lived experience together with
            educators, families, researchers and employers. Together we work to change the conditions that
            keep people from participating.
          </p>
          <details>
            <summary>Our vision</summary>
            <p>
              A world where neurominorities are understood, supported and celebrated, and can thrive in every
              part of life.
            </p>
          </details>
          <details>
            <summary>Our values</summary>
            <p>
              Inclusion, empowerment, representation, awareness, collaboration and research guide our work.
            </p>
          </details>
        </div>
      </div>
      <div className="split" id="services">
        <div>
          <h2>Who we support</h2>
          <p>
            We advocate for people who learn, think, communicate or experience the world differently. Every
            person has their own strengths and support needs.
          </p>
        </div>
        <div>
          <ul className="types">
            <li>Autism</li>
            <li>ADHD</li>
            <li>Dyslexia</li>
            <li>Dyscalculia</li>
            <li>Dyspraxia</li>
            <li>Tourette’s</li>
          </ul>
          <details>
            <summary>Understanding systemic barriers</summary>
            <p>
              <strong>Physical spaces.</strong> Noise, bright lights and crowding can make a room difficult to
              use.
            </p>
            <p>
              <strong>Communication.</strong> Meetings that demand an immediate spoken answer can exclude
              people who need time to process a question.
            </p>
            <p>
              <strong>Social expectations.</strong> Unspoken rules can make it difficult to join a group or
              take part in a conversation.
            </p>
            <p>
              <strong>Institutional bias.</strong> Hiring practices and school assessments can overlook what
              someone can do.
            </p>
          </details>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap split">
        <div>
          <h2>Get involved</h2>
          <p>Talk to us about volunteering, supporting a project or making your workplace more inclusive.</p>
          <a className="email" href="mailto:comms@ioneurodiversity.sg">
            comms@ioneurodiversity.sg
          </a>
        </div>
        <div className="join">
          <a href="#participate">Volunteer with us</a>
          <a href="#corporate">Corporate membership</a>
          <a href="mailto:comms@ioneurodiversity.sg">Donate by contacting ION</a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="wrap">
      <div>
        <a className="brand" href="#home">
          <img src="/Assets/LogoWide-01.png" alt="ION" />
          <span>
            Institute of Neurodiversity
            <br />
            <b>Singapore</b>
          </span>
        </a>
        <small>Member of</small>
        <a target="_blank" rel="noopener noreferrer" href="https://unglobalcompact.sg/">
          <img
            width="188"
            loading="lazy"
            src="/Assets/ungc-network-singapore.png"
            alt="UN Global Compact Network Singapore"
          />
        </a>
      </div>
      <div>
        <a href="#about">Our mission</a>
        <a href="#services">Who we support</a>
        <a href="#pillars">Our work</a>
        <a href="#team">Board of directors</a>
        <a href="#advisors">Advisors</a>
      </div>
      <div>
        <a href="#caregivers-circle">Caregivers Circle</a>
        <a href="#beyond-us">Beyond Us</a>
        <a href="#ion-training">ION training</a>
        <a href="#tuna-dialogue">Leadership Dialogue</a>
        <a href="#whitepaper">Whitepaper</a>
      </div>
      <div>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.linkedin.com/company/institute-of-neurodiversity-singapore/"
        >
          LinkedIn ↗
        </a>
        <a target="_blank" rel="noopener noreferrer" href="https://ioneurodiversity.org/">
          Visit ION HQ ↗
        </a>
        <a href="#home">Back to top ↑</a>
        <small>© 2026 ION Singapore</small>
      </div>
    </footer>
  )
}
