import React from "react";
import Card from "@/components/Card";
import clsx from "clsx";
import Image from "next/image";

const Card3: React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "bg-yellow-500",
      "pt-4 px-4",
      "md:pt-6 md:pl-6 md:pr-[53px]",
      "lg:p-6",
      "overflow-clip",
      className
    )}>
      <p className={"text-preset-3"}>Maintain a consistent posting schedule.</p>
      <div className={clsx(
        "mt-4",
        "-mb-[20.75px] md:-mb-[2px] lg:-mb-[62px]",
      )}>
        <Image
          src={"/images/illustration-consistent-schedule.webp"}
          alt={"consistent-schedule"}
          width={208}
          height={157}
        />
      </div>
    </Card>
  );
}

export default Card3;