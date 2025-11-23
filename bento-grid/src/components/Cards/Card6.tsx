import React from "react";
import clsx from "clsx";
import Card from "@/components/Card";
import Image from "next/image";

const Card6: React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "md:flex-row md:justify-between md:items-center",
      "bg-white",
      "gap-6 p-6",
      className
    )}>
      <div className={clsx(
        "flex flex-col",
        "gap-[15px]"
      )}>
        <p className={"text-preset-1"}>{">"}56%</p>
        <p className={"text-preset-4"}>faster audience growth</p>
      </div>
      <Image
        src={"/images/illustration-audience-growth.webp"}
        alt={"audience-growth"}
        width={178.93}
        height={66.58}
      />
    </Card>
  )
};

export default Card6;