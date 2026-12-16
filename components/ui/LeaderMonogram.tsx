import Image from "next/image";

export function LeaderMonogram({ name }: { name: string }) {
  const words = name.trim().replace(/^(mr|mrs|ms|dr)\.?\s+/i, "").split(/\s+/);
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  const initials = ((words[0][0] ?? "") + last).toUpperCase();

  return (
    <div aria-hidden="true" className="leader-stamp" data-initials={initials}>
      {initials === "AR" || initials === "AK" ? (
        <Image src="/visuals/leadership.webp" alt="" width={2043} height={770} unoptimized />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
