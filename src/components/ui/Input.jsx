export const Button = ({ children, className = "", variant = "primary", ...props }) => {
  const variantClass = `btn-${variant}`;
  return (
    <button
      className={`btn ${variantClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Input = ({ className = "", ...props }) => (
  <input
    className={`input-field ${className}`}
    {...props}
  />
);

export const Select = ({ children, className = "", ...props }) => (
  <select
    className={`input-field ${className}`}
    {...props}
  >
    {children}
  </select>
);
