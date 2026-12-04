import { person } from '../data.js';

function Photo(props) {
  return <img className="photo-round" src={props.src} alt={props.name} />;
}

function Contacts(props) {
  return (
    <div className="info">
      <p><b>Телефон:</b> {props.phone}</p>
      <p><b>Email:</b> {props.email}</p>
      <p><b>Місто проживання:</b> {props.city}</p>
    </div>
  );
}

function Job(props) {
  return (
    <li>
      <b>{props.position}</b>, {props.place} ({props.period})
    </li>
  );
}

function Experience(props) {
  return (
    <div>
      <h2>Досвід та навчання</h2>
      <ul>
        {props.jobs.map((j) => (
          <Job key={j.id} place={j.place} position={j.position} period={j.period} />
        ))}
      </ul>
    </div>
  );
}

function Project(props) {
  return (
    <li>
      <b>{props.name}</b> — {props.description}{' '}
      {props.link && (
        <a href={props.link} target="_blank" rel="noreferrer">
          {props.link}
        </a>
      )}
    </li>
  );
}

function Projects(props) {
  return (
    <div>
      <h2>Проєкти</h2>
      <ul>
        {props.projects.map((p) => (
          <Project
            key={p.id}
            name={p.name}
            description={p.description}
            link={p.link}
          />
        ))}
      </ul>
    </div>
  );
}

function Skills(props) {
  return (
    <div>
      <h2>Навички</h2>
      <ul>
        {props.skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

function Profile() {
  return (
    <div>
      <h1>{person.name}</h1>
      <div className="row">
        <Photo src={person.photo} name={person.name} />
        <Contacts phone={person.phone} email={person.email} city={person.city} />
      </div>
      <Experience jobs={person.experience} />
      <Projects projects={person.projects} />
      <Skills skills={person.skills} />
    </div>
  );
}

export default Profile;
