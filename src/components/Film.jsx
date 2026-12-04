import { film } from '../data.js';

function Poster(props) {
  return <img className="poster" src={props.src} alt={props.title} />;
}

function FilmInfo(props) {
  return (
    <div className="info">
      <p><b>Режисер:</b> {props.director}</p>
      <p><b>Рік випуску:</b> {props.year}</p>
      <p><b>Кіностудія:</b> {props.studio}</p>
      <p><b>Жанр:</b> {props.genre}</p>
      <p><b>Тривалість:</b> {props.duration}</p>
      <p>{props.description}</p>
    </div>
  );
}

function Film() {
  return (
    <div>
      <h1>Улюблений фільм: {film.title}</h1>
      <div className="row">
        <Poster src={film.poster} title={film.title} />
        <FilmInfo
          director={film.director}
          year={film.year}
          studio={film.studio}
          genre={film.genre}
          duration={film.duration}
          description={film.description}
        />
      </div>
    </div>
  );
}

export default Film;
