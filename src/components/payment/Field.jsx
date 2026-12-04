// A labelled text input for the checkout form.
const Field = ({
  id,
  label,
  type = "text",
  required,
  disabled,
  placeholder,
  invalid,
  errorMessage,
  onChange,
}) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <input
      type={type}
      name={id}
      id={id}
      required={required}
      disabled={disabled}
      placeholder={placeholder}
      className={invalid ? "invalid" : undefined}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-error` : undefined}
      onChange={onChange}
    />
    {invalid && (
      <p className="field-error" id={`${id}-error`}>
        {errorMessage}
      </p>
    )}
  </div>
);

export default Field;
