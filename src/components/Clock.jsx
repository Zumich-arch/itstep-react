import { useState, useEffect } from 'react';

function pad(n) {
  return String(n).padStart(2, '0');
}

function TimeBlock(props) {
  return (
    <div className="time-block">
      <span className="time-number">{pad(props.value)}</span>
      <span className="time-label">{props.label}</span>
    </div>
  );
}

function DateLine(props) {
  return <p className="date-line">{props.text}</p>;
}

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h1>Поточний час</h1>
      <div className="clock">
        <TimeBlock value={now.getHours()} label="години" />
        <TimeBlock value={now.getMinutes()} label="хвилини" />
        <TimeBlock value={now.getSeconds()} label="секунди" />
      </div>
      <DateLine text={now.toLocaleDateString('uk-UA')} />
    </div>
  );
}

export default Clock;
