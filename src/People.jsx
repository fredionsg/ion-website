import { useState } from 'react'
import { boardMembers, advisors, stories } from './content'
import { Rays, Loop, Bloom } from './Sections'
import Dialog from './Dialog'

function Person({ member }) {
  const [missing, setMissing] = useState(false)
  const { name, role, img, linkedin } = member
  return (
    <a
      href={linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name + ', ' + role + ' on LinkedIn'}
    >
      {missing ? (
        <span className="initials">
          {name
            .split(' ')
            .slice(0, 2)
            .map((word) => word[0])
            .join('')}
        </span>
      ) : (
        <img src={'/Assets/' + img} loading="lazy" alt="" onError={() => setMissing(true)} />
      )}
      <span>
        {name} ↗<small>{role}</small>
      </span>
    </a>
  )
}

export function People({ active }) {
  const members = active === 'advisors' ? advisors : boardMembers
  return (
    <section id="team" className="wrap section">
      <div className="row">
        <h2>Our people</h2>
        <div className="choices">
          <a href="#team" aria-current={active === 'team' || undefined}>
            Board of directors
          </a>
          <a href="#advisors" aria-current={active === 'advisors' || undefined}>
            Advisors and associates
          </a>
        </div>
      </div>
      <div id="people">
        {members.map((member) => (
          <Person key={member.name} member={member} />
        ))}
      </div>
    </section>
  )
}

function Story({ story, Mark, onPhoto }) {
  const [selected, setSelected] = useState(0)
  const { title, description, photos } = story
  const src = '/Assets/events/' + photos[selected]
  return (
    <figure>
      <Mark />
      <button onClick={() => onPhoto({ title, src })} aria-label={'Enlarge ' + title + ' photo'}>
        <img key={src} src={src} alt={title} loading="lazy" />
      </button>
      <div className="thumbnails">
        {photos.map((file, i) => (
          <button
            key={file}
            aria-pressed={i === selected}
            aria-label={title + ', photo ' + (i + 1)}
            onClick={() => setSelected(i)}
          >
            <img src={'/Assets/events/' + file} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <figcaption>
        <h3>{title}</h3>
        <p>{description}</p>
      </figcaption>
    </figure>
  )
}

export function Community({ photo, onPhoto }) {
  const marks = [Rays, Loop, Bloom]
  return (
    <section id="impact" className="wrap section">
      <h2>In the community</h2>
      <div id="stories">
        {stories.map((story, i) => (
          <Story key={story.title} story={story} Mark={marks[i]} onPhoto={onPhoto} />
        ))}
      </div>
      {photo && (
        <Dialog className="photo" onDismiss={() => onPhoto(null)}>
          <div id="modal-body">
            <img src={photo.src} alt="" />
            <p id="modal-title">{photo.title}</p>
          </div>
        </Dialog>
      )}
    </section>
  )
}
