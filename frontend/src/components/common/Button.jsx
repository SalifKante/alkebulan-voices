import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-alkebulan-red hover:bg-alkebulan-red-dark text-white shadow-md hover:shadow-lg',
  secondary: 'bg-alkebulan-green hover:bg-alkebulan-green-light text-white shadow-md hover:shadow-lg',
  outline: 'border-2 border-alkebulan-green text-alkebulan-green hover:bg-alkebulan-green hover:text-white',
  gold: 'bg-alkebulan-gold hover:bg-amber-600 text-white shadow-md hover:shadow-lg',
  ghost: 'text-alkebulan-green hover:bg-alkebulan-green/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3.5 text-lg',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 font-body font-semibold rounded-lg transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return <Link to={to} className={classes} {...props}>{children}</Link>;
  }
  if (href) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }
  return <button className={classes} {...props}>{children}</button>;
}
