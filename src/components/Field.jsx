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
        min={props.min}
        max={props.max}
        step={props.step}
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
  min: PropTypes.string,
  max: PropTypes.string,
  step: PropTypes.string,
};

export default Field;
