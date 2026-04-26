import Image from "next/image";

export default function IconDotsMenu() {
  return (
    <Image
      src="/svg/more-dots.svg"
      className="w-5 h-5"
      alt=""
      width={20}
      height={20}
      unoptimized
    />
  );
}
