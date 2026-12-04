import React, { Component } from 'react';
import { city } from '../data.js';

class CityInfo extends Component {
  render() {
    return (
      <div className="info">
        <p><b>Країна:</b> {this.props.country}</p>
        <p><b>Рік заснування:</b> {this.props.founded}</p>
        <p>{this.props.description}</p>
      </div>
    );
  }
}

class Photo extends Component {
  render() {
    return (
      <div className="photo">
        <img src={this.props.src} alt={this.props.title} />
        <p>{this.props.title}</p>
      </div>
    );
  }
}

class PhotoList extends Component {
  render() {
    return (
      <div className="photos">
        {this.props.photos.map((p) => (
          <Photo key={p.id} src={p.src} title={p.title} />
        ))}
      </div>
    );
  }
}

class CityClass extends Component {
  render() {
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
}

export default CityClass;
