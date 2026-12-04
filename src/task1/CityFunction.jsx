import { city } from '../data.js';

function CityInfo(props) {
  return (
    <div className="info">
      <p><b>Країна:</b> {props.country}</p>
      <p><b>Рік заснування:</b> {props.founded}</p>
      <p>{props.description}</p>
    </div>
  );
}

function Photo(props) {
  return (
    <div className="photo">
      <img src={props.src} alt={props.title} />
      <p>{props.title}</p>
    </div>
  );
}

function PhotoList(props) {
  return (
    <div className="photos">
      {props.photos.map((p) => (
        <Photo key={p.id} src={p.src} title={p.title} />
      ))}
    </div>
  );
}

function CityFunction() {
  return (
    <div>
      <h1>{city.name}</h1>
      <CityInfo
        country={city.country}
        founded={city.founded}
        description={city.description}
      />
      <h2>Пам'ятки міста</h2>
      <PhotoList photos={city.photos} />
    </div>
  );
}

export default CityFunction;
