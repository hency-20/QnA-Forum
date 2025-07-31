import clsx from 'clsx';
import type { ButtonHTMLAttributes } from 'react';
import LoadingSVG from '../assets/loading.svg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  icon?: string;
}

const Button = ({
  children,
  className,
  disabled,
  isLoading,
  icon,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={clsx(
        'flex justify-center items-center text-white bg-green-600 hover:opacity-85 font-medium rounded-lg text-sm px-5 py-2.5 cursor-pointer',
        className,
        { 'opacity-85 cursor-not-allowed': disabled }
      )}
      {...props}>
      {icon && (
        <img
          src={icon}
          alt="Loading..."
          className={clsx('w-5 h-4', { 'mr-2': !!children })}
        />
      )}
      {isLoading && (
        <img
          src={LoadingSVG}
          alt="Loading..."
          className="w-5 h-4 mr-2 animate-spin"
        />
      )}
      {children}
    </button>
  );
};

export default Button;
