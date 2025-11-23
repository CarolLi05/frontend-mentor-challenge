import React from "react";
import Image from "next/image";
import clsx from "clsx";
import Card from "@/components/Card";

const Card1: React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "justify-center items-center",
      "bg-purple-500",
      "text-center text-white",
      "px-8 py-10",
      "md:px-[76px] md:py-[72px]",
      "lg:px-[62px] md:py-8",
      className
    )}>
      <p className={"text-preset-1 mb-6"}>
        Social Media
        <span className="text-yellow-500"> 10x </span>
        <span className="italic">Faster </span>
        with AI
      </p>
      <Image
        src={"/images/illustration-five-stars.webp"}
        alt={"five-stars"}
        width={192}
        height={32}
        className={"mb-2"}
      />
      <p className={"text-preset-4"}>Over 4,000 5-star reviews</p>
    </Card>
  );
};

export default Card1;