import Card from "@/components/Card";
import Image from "next/image";
import clsx from "clsx";

export default function Home() {
  return (
    <div className={clsx(
      "grid gap-8"
    )}>
      <Card className={clsx(
        "justify-center items-center",
        "bg-purple-500",
        "text-center text-white",
        "px-8 py-10",
        "md:px-[76px] md:py-[72px]",
        "lg:px-[62px] md:py-8",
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
      <Card className={clsx(
        "justify-center items-center",
        "bg-white",
        "p-4 md:p-6",
        "overflow-clip"
      )}>
        <div className={clsx(
          "flex justify-center items-center",
          "mb-4 md:mb-[54.46px] lg:mb-[20.46px]"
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
    </div>
  );
}
