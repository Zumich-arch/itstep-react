import React, { Component } from 'react';
import { book } from '../data.js';

class BookInfo extends Component {
  render() {
    return (
      <div className="info">
        <p><b>Автор:</b> {this.props.author}</p>
        <p><b>Жанр:</b> {this.props.genre}</p>
        <p><b>Кількість сторінок:</b> {this.props.pages}</p>
      </div>
    );
  }
}

class Review extends Component {
  render() {
    return (
      <div className="review">
        <p className="title">{this.props.title}</p>
        <p>{this.props.text}</p>
      </div>
    );
  }
}

class ReviewList extends Component {
  render() {
    return (
      <div>
        {this.props.reviews.map((r) => (
          <Review key={r.id} title={r.title} text={r.text} />
        ))}
      </div>
    );
  }
}

class BookClass extends Component {
  render() {
    return (
      <div>
        <h1>{book.title}</h1>
        <BookInfo
          author={book.author}
          genre={book.genre}
          pages={book.pages}
        />
        <h2>Рецензії</h2>
        <ReviewList reviews={book.reviews} />
      </div>
    );
  }
}

export default BookClass;
