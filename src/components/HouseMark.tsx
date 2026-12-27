import { HOUSE_MARK } from "@/lib/house-art";

export default function HouseMark({ size = 32 }: { size?: number }) {
  return (
    <img
      src={HOUSE_MARK}
      alt=""
      width={size}
      height={size}
      className="rounded-full object-cover shadow-[0_0_16px_rgba(139,133,209,.45)]"
      style={{ width: size, height: size }}
    />
  );
}
