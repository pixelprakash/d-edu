import { useState } from 'react'
import './App.css'
import PillNav from './PillNav'
import Ticker from './Ticker'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PillNav
        logo="https://via.placeholder.com/40"
        logoAlt="DESED26 Logo"
        items={[
          { label: 'About', href: '#about' },
          { label: 'Themes', href: '#themes' },
          { label: 'Schedule', href: '#schedule' },
          { label: 'Contact', href: '#contact' }
        ]}
        activeHref="#about"
        baseColor="#000000"
        pillColor="#ffffff"
        hoveredPillTextColor="#ffffff"
        pillTextColor="#000000"
        initialLoadAnimation={true}
      />

      <div className="hero">
        <h1>DESED26</h1>
        <p>The conference invites papers in the areas of Design teaching and learning from the perspectives of technology, culture and heritage. Inviting proposals for paper presentations, workshops/interactive sessions, poster proposals</p>
      </div>

      <Ticker />

      <div className="about">
        <h2>About the Conference</h2>
        <p>The Design Education Symposium is a biennial platform uniting educators, researchers, and students to reimagine design pedagogy in India and beyond. Since 2019, it has been hosted by leading institutions such as IIT Bombay, IIT Guwahati, NTU Singapore, and IIT Delhi. The 2026 edition hosted by the Department of Design, IIT Hyderabad, will continue this legacy of fostering dialogue, collaboration, & innovation in design education.</p>
      </div>

      <div className="invite">
        <h2>Who Are Invited?</h2>
        <p>The Conference aims for interactive and participatory discussions, dialogues and colloquy between design academicians, researchers, students, enthusiasts and of course practitioners of design.</p>

        <p>The conference will include:</p>

        <ul className="listofinvitees">
          <li>PLENARY SESSIONS: Design knowledge and vision sharing shared by eminent keynote speakers</li>
          <li>TOPIC-ORIENTED SESSIONS: Prominent speakers and paper presentations</li>
          <li>PANEL DISCUSSIONS: Focused panel discussions</li>
          <li>WORK-GROUP DISCUSSIONS: Track focused working group discussions</li>
        </ul>
      </div>

      <div className="collab">
        <h2>Collaboration Opportunities</h2>
        <p>Opportunities for additional events will be shared along with the "CALL FOR PAPERS" advertisement. Booking opportunities will focus events to run parallelly during the conference hours.</p>
        <p>We invite you to participate in the whol-istic areas of Design Education & expand the horizons of designers everywhere.</p>
        <ol className="listofopps">
          <li>Workshop Events</li>
          <li>Speaker Talks</li>
          <li>Exhibitions</li>
          <li>Open-Foyer Stalls</li>
          <li>Business & Project Pitch Session</li>
          <li>Startups & Ventures Showcase</li>
          <li>Opportunity Summit</li>
          <li>Exhibit Display of Novel Technology</li>
        </ol>
      </div>
    </>
  )
}

export default App