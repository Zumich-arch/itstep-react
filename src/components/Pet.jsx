import { pet } from '../data.js';

function PetPhoto(props) {
  return <img className="poster" src={props.src} alt={props.name} />;
}

function PetInfo(props) {
  return (
    <div className="info">
      <p><b>Вид:</b> {props.kind}</p>
      <p><b>Порода:</b> {props.breed}</p>
      <p><b>Вік:</b> {props.age} р.</p>
      <p><b>Окрас:</b> {props.color}</p>
    </div>
  );
}

function Favorites(props) {
  return (
    <div>
      <h2>Що любить</h2>
      <ul>
        {props.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Pet() {
  return (
    <div>
      <h1>Мій улюбленець: {pet.name}</h1>
      <div className="row">
        <PetPhoto src={pet.photo} name={pet.name} />
        <PetInfo
          kind={pet.kind}
          breed={pet.breed}
          age={pet.age}
          color={pet.color}
        />
      </div>
      <Favorites items={pet.favorites} />
    </div>
  );
}

export default Pet;
