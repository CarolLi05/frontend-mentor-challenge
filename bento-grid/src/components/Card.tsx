import React, { PropsWithChildren } from "react";

import clsx from 'clsx';

interface CardProps extends PropsWithChildren{
  className?: string;
}


const Card: React.FC<CardProps> = ({
  children,
  className
}) => {
  return (
    <div className={clsx(
      "rounded-[10px]",
      "flex flex-col",
      className
    )}>
      {children}
    </div>
  )
};

export default Card;