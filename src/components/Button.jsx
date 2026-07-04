function Button({ label, onClick, type = 'button', variant = 'primary' }) {
  return (
    <button type={type} className={`btn ${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;
