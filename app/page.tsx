const spotlights = [
  {
    title: "Campaign North Star",
    description:
      "An immersive launch narrative that makes the brand feel like a movement. Anchor emotion first, product second.",
    cue: "Amplify belonging"
  },
  {
    title: "Moments to Own",
    description:
      "Own the midnight scroll with cinematic, tactile visuals. Introduce a signature light motif that threads every touchpoint.",
    cue: "Make it feel inevitable"
  },
  {
    title: "Collaboration Pulse",
    description:
      "Weekly creative salons with the wider studio collective. Chase sparks, leave with one brave decision.",
    cue: "Follow the tension"
  }
];

const timeline = [
  {
    label: "Discovery",
    focus: "Mood film, language palette, intuition studies",
    energy: "Curious"
  },
  {
    label: "Concept",
    focus: "Narrative architecture, hero shot tests, sonic bed",
    energy: "Electric"
  },
  {
    label: "Production",
    focus: "Director's deck, color scripts, live R&D",
    energy: "Grounded"
  },
  {
    label: "Launch",
    focus: "Premiere night, digital takeover, experiential moments",
    energy: "Joyful"
  }
];

const palette = [
  { name: "Afterglow", hex: "#FDE68A", mood: "Hopeful dawn light" },
  { name: "Velvet Night", hex: "#1D1E2C", mood: "Intimate theatre" },
  { name: "Neon Ember", hex: "#F97316", mood: "Tension and warmth" },
  { name: "Soft Pulse", hex: "#A855F7", mood: "Cinematic depth" }
];

const inspirations = [
  {
    title: "Frame Language",
    items: ["A24 wide lenses", "Staggered focus pulls", "Analog film grain"]
  },
  {
    title: "Sound Bed",
    items: ["Muted synth swells", "Found sound texture", "Vocal hums"]
  },
  {
    title: "Experience Hooks",
    items: ["Immersive foyer installation", "Projection-mapped story wall", "Tactile take-home"]
  }
];

const collaborators = [
  { name: "Mila", role: "Narrative Alchemist", status: "On call" },
  { name: "Jonah", role: "Motion Poet", status: "In edit" },
  { name: "Rey", role: "Interactive Sculptor", status: "Prototyping" }
];

export default function Page() {
  return (
    <main className="page">
      <section className="hero">
        <div className="grain" />
        <div className="hero__content">
          <span className="tag">Creative Director&apos;s Room</span>
          <h1>Where instincts meet deliberate storytelling.</h1>
          <p>
            Step into the room where big ideas earn their form. This space keeps the vision sharp, the
            collaborators aligned, and the energy tuned to cinematic brilliance.
          </p>
          <div className="hero__rail">
            {spotlights.map((item) => (
              <article key={item.title} className="card card--glass">
                <header>
                  <h2>{item.title}</h2>
                  <span className="cue">{item.cue}</span>
                </header>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="hero__halo" />
      </section>

      <section className="section room">
        <div className="room__panel room__panel--left">
          <h3>Room Atmosphere</h3>
          <p>
            Dimmed walls. Projectors looping concept films. A tactile moodboard hovering, ready to rearrange with a
            gesture. Lighting shifts as decisions lock in.
          </p>
          <div className="room__grid">
            <div className="room__grid-item">
              <span className="label">Lighting</span>
              <strong>Gradient dusk</strong>
              <span className="note">Sculpt shadows, reveal texture.</span>
            </div>
            <div className="room__grid-item">
              <span className="label">Sound</span>
              <strong>Layered ambient</strong>
              <span className="note">Match tempo to heartbeat.</span>
            </div>
            <div className="room__grid-item">
              <span className="label">Texture</span>
              <strong>Poured concrete</strong>
              <span className="note">Grounding the imagination.</span>
            </div>
            <div className="room__grid-item">
              <span className="label">Smell</span>
              <strong>Charred cedar</strong>
              <span className="note">Memory-triggering warmth.</span>
            </div>
          </div>
        </div>
        <div className="room__panel room__panel--right">
          <h3>Concept Timeline</h3>
          <ul className="timeline">
            {timeline.map((phase) => (
              <li key={phase.label}>
                <div className="timeline__header">
                  <span className="timeline__label">{phase.label}</span>
                  <span className="timeline__energy">{phase.energy}</span>
                </div>
                <p>{phase.focus}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section mood">
        <div className="mood__intro">
          <h3>Mood Palette</h3>
          <p>
            Colors selected to choreograph emotional beats across film, digital, and experiential touchpoints. Each
            hue builds a resonant rhythm.
          </p>
        </div>
        <div className="palette">
          {palette.map((color) => (
            <div key={color.name} className="swatch" style={{ background: color.hex }}>
              <div className="swatch__overlay" />
              <span className="swatch__name">{color.name}</span>
              <code className="swatch__hex">{color.hex}</code>
              <small>{color.mood}</small>
            </div>
          ))}
        </div>
      </section>

      <section className="section ideas">
        <div className="ideas__board">
          <h3>Idea Backboard</h3>
          <p>
            Pin the provocations that refuse to leave the room. They shape the pitch, they bend the storyboard, they
            keep the work honest.
          </p>
          <div className="ideas__columns">
            {inspirations.map((list) => (
              <div key={list.title} className="ideas__column">
                <h4>{list.title}</h4>
                <ul>
                  {list.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="ideas__callout card card--glass">
          <span className="tag tag--muted">Creative mantra</span>
          <p>&ldquo;We chase what goosebumps feel like. We leave only when the story plays effortlessly in the mind&apos;s cinema.&rdquo;</p>
        </div>
      </section>

      <section className="section collaborators">
        <div className="collaborators__intro">
          <h3>Collaborator Status</h3>
          <p>
            Drop into the flow. Every collaborator knows the cue, the energy, and the next move.
          </p>
        </div>
        <div className="collaborators__grid">
          {collaborators.map((person) => (
            <article key={person.name} className="collaborator card card--glow">
              <header>
                <h4>{person.name}</h4>
                <span>{person.role}</span>
              </header>
              <footer>
                <span className="status">{person.status}</span>
              </footer>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
