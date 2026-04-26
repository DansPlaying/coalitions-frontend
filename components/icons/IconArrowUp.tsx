import Image from "next/image";

interface Props {
  className?: string;
}

export default function IconArrowUp({ className }: Props) {
  return (
    <Image
      src="/svg/ArrowUp.svg"
      alt=""
      width={10}
      height={6}
      unoptimized
      className={className}
    />
  );
}
