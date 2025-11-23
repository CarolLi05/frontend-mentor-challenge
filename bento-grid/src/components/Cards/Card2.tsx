import React from "react";
import Image from "next/image";
import clsx from "clsx";
import Card from "@/components/Card";

const Card2: React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "justify-center items-center",
      "md:justify-start items-start",
      "bg-white",
      "p-4 md:p-6",
      "overflow-clip",
      className
    )}>
      <div className={clsx(
        "self-end",
        "mb-4 md:mb-[54.46px] lg:mb-[20.46px]",
        "md:-mr-[12.8px] lg:-mr-[84.08px]"
      )}>
        <Image
          src={"/images/illustration-multiple-platforms.webp"}
          alt={"multiple-platforms"}
          width={316.08}
          height={66.54}
        />
      </div>
      <p className={clsx(
        "text-preset-3",
        "md:mr-24 lg:mr-0",
      )}>
        Manage multiple accounts and platforms.
      </p>
    </Card>
  );
};

export default Card2;