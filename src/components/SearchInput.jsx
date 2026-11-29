import './styles.css';

export default function SearchInput({
  value = '',
  onChange,
  placeholder = 'Search profile',
  id = 'profile-search',
  className = '',
  ...props
}) {
  return (
    <div className={`search-input ${className}`.trim()}>
      <svg
        className="search-input__icon"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="13.5" cy="13.5" r="10" />
        <path d="m21 21 7 7" />
      </svg>
      <input
        id={id}
        className="search-input__field"
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        {...props}
      />
    </div>
  );
}