import { book } from '../data.js';

function BookInfo(props) {
  return (
    <div className="info">
      <p><b>Автор:</b> {props.author}</p>
      <p><b>Жанр:</b> {props.genre}</p>
      <p><b>Кількість сторінок:</b> {props.pages}</p>
    </div>
  );
}

function Review(props) {
  return (
    <div className="review">
      <p className="title">{props.title}</p>
      <p>{props.text}</p>
    </div>
  );
}

function ReviewList(props) {
  return (
    <div>
      {props.reviews.map((r) => (
        <Review key={r.id} title={r.title} text={r.text} />
      ))}
    </div>
  );
}

function BookFunction() {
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

export default BookFunction;
