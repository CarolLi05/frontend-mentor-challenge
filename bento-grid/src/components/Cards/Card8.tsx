import React from "react";
import Card from "@/components/Card";
import clsx from "clsx";
import Image from "next/image";

const Card8:React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "bg-yellow-500",
      "p-6",
      "gap-6 lg:gap-[55.5px]",
      className
    )}>
      <p className={"text-preset-2"}>Write your content using AI.</p>
      <Image
        src={"/images/illustration-ai-content.webp"}
        alt={"ai-content"}
        width={219.95}
        height={222.5}
        className={"lg:-mr-[11.5px]"}
      />
    </Card>
  );
};

export default Card8;