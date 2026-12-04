import PropTypes from 'prop-types';
import { restaurant } from '../data.js';

function Rating(props) {
  const filled = Math.round(props.value);

  return (
    <div className="rating">
      <span className="stars" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= filled ? 'star on' : 'star'}>
            ★
          </span>
        ))}
      </span>
      <span className="rating-number">{props.value.toFixed(1)}</span>
      <span className="rating-max">з 5</span>
    </div>
  );
}

Rating.propTypes = {
  value: PropTypes.number.isRequired,
};

function RestaurantImage(props) {
  return (
    <div className="photo-box">
      <span className="photo-placeholder">Фото ресторану</span>
      <img
        src={props.src}
        alt={props.name}
        onError={(e) => (e.target.style.display = 'none')}
      />
    </div>
  );
}

RestaurantImage.propTypes = {
  src: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
};

function RestaurantInfo(props) {
  return (
    <dl className="details">
      <div className="detail">
        <dt>Адреса</dt>
        <dd>{props.address}</dd>
      </div>
      <div className="detail">
        <dt>Кухня</dt>
        <dd>{props.cuisine}</dd>
      </div>
      <div className="detail">
        <dt>Рейтинг</dt>
        <dd>
          <Rating value={props.rating} />
        </dd>
      </div>
    </dl>
  );
}

RestaurantInfo.propTypes = {
  address: PropTypes.string.isRequired,
  cuisine: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
};

function Restaurant(props) {
  return (
    <article className="card restaurant">
      <RestaurantImage src={props.image} name={props.name} />
      <div className="restaurant-body">
        <h1 className="title">{props.name}</h1>
        <RestaurantInfo
          address={props.address}
          cuisine={props.cuisine}
          rating={props.rating}
        />
      </div>
    </article>
  );
}

Restaurant.propTypes = {
  name: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  cuisine: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
};

function RestaurantPage() {
  return (
    <Restaurant
      name={restaurant.name}
      address={restaurant.address}
      rating={restaurant.rating}
      cuisine={restaurant.cuisine}
      image={restaurant.image}
    />
  );
}

export default RestaurantPage;
