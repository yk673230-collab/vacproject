function InputField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  options,
  textarea = false,
  required = false,
  error,
}) {
  return (
    <div className="field-group">
      <label htmlFor={name}>{label}{required ? ' *' : ''}</label>

      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows="4"
        />
      ) : type === 'select' ? (
        <select id={name} name={name} value={value} onChange={onChange}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : type === 'radio' ? (
        <div className="radio-group">
          {options.map((option) => (
            <label key={option.value} className="radio-label">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      )}

      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

export default InputField;
