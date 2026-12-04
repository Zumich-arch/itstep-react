import { useState } from 'react';
import PropTypes from 'prop-types';

function Field(props) {
  return (
    <label className="field">
      <span className="field-label">{props.label}</span>
      <input
        type={props.type}
        value={props.value}
        onChange={props.onChange}
        placeholder={props.placeholder}
        autoComplete="off"
      />
    </label>
  );
}

Field.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

function ShowPassword(props) {
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={props.checked}
        onChange={(e) => props.onChange(e.target.checked)}
      />
      Показати пароль
    </label>
  );
}

ShowPassword.propTypes = {
  checked: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
};

function Credentials(props) {
  const shownPassword = props.showPassword
    ? props.password
    : '•'.repeat(props.password.length);

  return (
    <dl className="details">
      <div className="detail">
        <dt>Логін</dt>
        <dd>{props.login}</dd>
      </div>
      <div className="detail">
        <dt>Пароль</dt>
        <dd className="password-value">{shownPassword}</dd>
      </div>
    </dl>
  );
}

Credentials.propTypes = {
  login: PropTypes.string.isRequired,
  password: PropTypes.string.isRequired,
  showPassword: PropTypes.bool.isRequired,
};

function LoginForm(props) {
  const [login, setLogin] = useState(props.initialLogin || '');
  const [password, setPassword] = useState(props.initialPassword || '');
  const [saved, setSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const canSave = login.trim() !== '' && password !== '';

  function handleSubmit(e) {
    e.preventDefault();
    if (canSave) {
      setSaved(true);
    }
  }

  return (
    <div className="card login">
      <h1 className="title">{props.title}</h1>

      {saved ? (
        <div>
          <p className="note">Дані збережено. Ви можете їх змінити.</p>
          <Credentials
            login={login}
            password={password}
            showPassword={showPassword}
          />
          <ShowPassword checked={showPassword} onChange={setShowPassword} />
          <button className="btn" onClick={() => setSaved(false)}>
            Змінити дані
          </button>
        </div>
      ) : (
        <form className="form" onSubmit={handleSubmit}>
          <Field
            label="Логін"
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            placeholder="Введіть логін"
          />
          <Field
            label="Пароль"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Введіть пароль"
          />
          <ShowPassword checked={showPassword} onChange={setShowPassword} />
          <button className="btn" type="submit" disabled={!canSave}>
            Зберегти
          </button>
          {!canSave && (
            <p className="hint">Заповніть логін і пароль, щоб зберегти.</p>
          )}
        </form>
      )}
    </div>
  );
}

LoginForm.propTypes = {
  title: PropTypes.string.isRequired,
  initialLogin: PropTypes.string,
  initialPassword: PropTypes.string,
};

export default LoginForm;
