import type { AdminUser } from "./types";

type UserAvatarProps = {
  user: AdminUser;
  size?: "sm" | "md";
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function UserAvatar({ user, size = "md" }: UserAvatarProps) {
  const sizeClasses = size === "sm" ? "h-8 w-8 text-xs" : "h-9 w-9 text-xs";

  if (user.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.avatarUrl}
        alt={user.name}
        className={`${sizeClasses} shrink-0 rounded-full border border-slate-200 object-cover`}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses} flex shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-800 font-semibold text-white`}
      aria-label={user.name}
    >
      {getInitials(user.name)}
    </div>
  );
}
