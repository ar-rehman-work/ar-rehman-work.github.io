import ButtonLink from '../ui/ButtonLink'
import { heroFocusItems, profile } from '../../data/profileData'

function HeroSection() {
  return (
    <section id='top' className='hero section'>
      <div className='container hero__grid'>
        <div className='hero__content'>
          <p className='eyebrow hero__eyebrow'>Senior Software Engineer · Lahore, Pakistan</p>
          <h1 className='hero__title'>
            I build <span>reliable software</span> for real-world problems.
          </h1>
          <p className='hero__headline'>{profile.headline}</p>
          <p className='hero__lead'>{profile.summary}</p>

          <div className='hero-focus' aria-label='Core areas'>
            <ul>
              {heroFocusItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className='hero__actions' aria-label='Primary calls to action'>
            <ButtonLink href='#projects'>Explore my work <span aria-hidden='true'>↗</span></ButtonLink>
            <ButtonLink href={profile.linkedIn} variant='secondary' target='_blank' rel='noreferrer'>
              LinkedIn <span aria-hidden='true'>↗</span>
            </ButtonLink>
            <a className='hero__text-link' href={profile.github} target='_blank' rel='noreferrer'>
              GitHub profile ↗
            </a>
          </div>
          <p className='hero__availability'><span aria-hidden='true' /> Open to remote opportunities</p>
        </div>

        <div className='hero__photo-wrap'>
          <div className='hero__photo-frame'>
            <img className='hero__photo' src={profile.photo} alt={profile.name} />
          </div>
          <div className='hero__photo-note'>
            <span className='hero__photo-note-mark'>✳</span>
            <span>Backend · Full-stack · AI</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
