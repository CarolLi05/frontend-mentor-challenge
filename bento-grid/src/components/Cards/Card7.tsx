import React from "react";
import Card from "@/components/Card";
import clsx from "clsx";
import Image from "next/image";

const Card7: React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "gap-6",
      "bg-yellow-100",
      "p-8",
      "md:py-[75.7px] md:px-6",
      "lg:py-[78.32px] md:px-8",
      className
    )}>
      <p className={"text-preset-2"}>
        Create and schedule content
        <span className={"text-purple-500 italic"}> quicker.</span>
      </p>
      <Image
        src={"/images/illustration-create-post.webp"}
        alt={"create-post"}
        width={190.47}
        height={90.35}
      />
    </Card>
  );
};

export default Card7;