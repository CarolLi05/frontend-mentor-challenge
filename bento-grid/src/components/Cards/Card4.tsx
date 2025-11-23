import React from "react";
import clsx from "clsx";
import Card from "@/components/Card";
import Image from "next/image";

const Card4: React.FC<{className?: string}> = ({
  className
}) => {
  return (
    <Card className={clsx(
      "justify-center items-center gap-6",
      "lg:justify-start",
      "text-center lg:text-start",
      "bg-purple-100",
      "px-[17.47px] py-8",
      "md:px-[165.35px] lg:p-8",
      className
    )}>
      <p className={"text-preset-3"}>Schedule to social media.</p>
      <div className={clsx(
        "lg:-mr-[133.3px]"
      )}>
        <Image
          src={"/images/illustration-schedule-posts.webp"}
          alt={"schedule-posts"}
          width={308.06}
          height={272.91}
        />
      </div>
      <p className={"text-preset-4"}>Optimize post timings to publish content at the perfect time for your audience.</p>
    </Card>
  );
};

export default Card4;