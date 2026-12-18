import Image from "next/image";

export const Cookie = ({ sizes, priority }: { sizes: string; priority?: boolean }) => (
  <Image className="cookie-stack" src="/hero/yigin.webp" alt="" width={1600} height={1480} sizes={sizes} quality={82} priority={priority} />
);
