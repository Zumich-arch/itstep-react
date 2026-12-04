import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Field from './Field.jsx';
import { restaurant as defaultRestaurant } from '../data.js';

const STORAGE_KEY = 'restaurant';

function loadRestaurant() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    // якщо localStorage недоступний, беремо дані за замовчуванням
  }
  return defaultRestaurant;
}

const restaurantShape = PropTypes.shape({
  name: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  cuisine: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
});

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
        onLoad={(e) => (e.target.style.display = 'block')}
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

function RestaurantView(props) {
  return (
    <div>
      <h1 className="title">{props.restaurant.name}</h1>
      <RestaurantInfo
        address={props.restaurant.address}
        cuisine={props.restaurant.cuisine}
        rating={props.restaurant.rating}
      />
      <div className="actions">
        <button className="btn" onClick={props.onEdit}>
          Редагувати
        </button>
      </div>
    </div>
  );
}

RestaurantView.propTypes = {
  restaurant: restaurantShape.isRequired,
  onEdit: PropTypes.func.isRequired,
};

function RestaurantForm(props) {
  const [name, setName] = useState(props.restaurant.name);
  const [address, setAddress] = useState(props.restaurant.address);
  const [cuisine, setCuisine] = useState(props.restaurant.cuisine);
  const [rating, setRating] = useState(String(props.restaurant.rating));
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    const ratingNumber = Number(rating);

    if (!name.trim() || !address.trim() || !cuisine.trim()) {
      setError('Заповніть назву, адресу та тип кухні.');
      return;
    }
    if (rating === '' || isNaN(ratingNumber) || ratingNumber < 0 || ratingNumber > 5) {
      setError('Рейтинг має бути числом від 0 до 5.');
      return;
    }

    props.onSave({
      name: name.trim(),
      address: address.trim(),
      cuisine: cuisine.trim(),
      rating: ratingNumber,
      image: props.restaurant.image,
    });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h1 className="title">Редагування</h1>
      <Field
        label="Назва"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Field
        label="Адреса"
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <Field
        label="Тип кухні"
        type="text"
        value={cuisine}
        onChange={(e) => setCuisine(e.target.value)}
      />
      <Field
        label="Рейтинг (від 0 до 5)"
        type="number"
        min="0"
        max="5"
        step="0.1"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      <div className="actions">
        <button className="btn" type="submit">
          Зберегти
        </button>
        <button className="btn btn-secondary" type="button" onClick={props.onCancel}>
          Скасувати
        </button>
      </div>
    </form>
  );
}

RestaurantForm.propTypes = {
  restaurant: restaurantShape.isRequired,
  onSave: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

function Restaurant(props) {
  const [restaurant, setRestaurant] = useState(loadRestaurant);
  const [editing, setEditing] = useState(false);

  // зберігаємо зміни, щоб вони не зникали після оновлення сторінки
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(restaurant));
    } catch (e) {
      // нічого не робимо
    }
  }, [restaurant]);

  function handleSave(newData) {
    setRestaurant(newData);
    setEditing(false);
  }

  return (
    <article className="card restaurant">
      <RestaurantImage src={restaurant.image} name={restaurant.name} />
      <div className="restaurant-body">
        {editing ? (
          <RestaurantForm
            restaurant={restaurant}
            onSave={handleSave}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <RestaurantView
            restaurant={restaurant}
            onEdit={() => setEditing(true)}
          />
        )}
      </div>
    </article>
  );
}

function RestaurantPage() {
  return <Restaurant />;
}

export default RestaurantPage;
