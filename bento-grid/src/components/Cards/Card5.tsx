import React from "react";
import Card from "@/components/Card";
import clsx from "clsx";
import Image from "next/image";

const Card5: React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "gap-10 lg:gap-[11.32px]",
      "justify-center items-center",
      "px-[43px] py-6",
      "md:flex-row md:px-[81.66px] py-[22.89px]",
      "lg:px-6",
      "bg-purple-500",
      "text-white",
      className
    )}>
      <Image
        src={"/images/illustration-grow-followers.webp"}
        alt={"grow-followers"}
        width={227.68}
        height={200.22}
      />
      <p className={"text-preset-2"}>Grow followers with non-stop content.</p>
    </Card>
  );
};

export default Card5;