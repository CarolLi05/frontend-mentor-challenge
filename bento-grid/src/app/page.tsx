import clsx from "clsx";
import Card1 from "@/components/Cards/Card1";
import Card2 from "@/components/Cards/Card2";
import Card3 from "@/components/Cards/Card3";
import Card4 from "@/components/Cards/Card4";
import Card5 from "@/components/Cards/Card5";
import Card6 from "@/components/Cards/Card6";
import Card7 from "@/components/Cards/Card7";
import Card8 from "@/components/Cards/Card8";

export default function Home() {
  return (
    <div className={clsx(
      "grid",
      "gap-8"
    )}>
      <Card1 />
      <Card2 />
      <Card3 />
      <Card4 />
      <Card5 />
      <Card6 />
      <Card7 />
      <Card8 />
    </div>
  );
}
