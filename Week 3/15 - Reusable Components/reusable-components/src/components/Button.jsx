function Button({
  children,
  type = 'button',
  variant = 'primary',
  onClick,
  ...restProps
}) {
  return (
    <button
      type={type}
      className={`button button-${variant}`}
      onClick={onClick}
      {...restProps}
    >
      {children}
    </button>
  )
}

export default Button