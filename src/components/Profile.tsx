type ProfileProps = {
  name: string;
  bio: string;
};

export default function Profile({ name, bio }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 더미 프로필 사진: 나중에 실제 이미지로 교체 */}
      <div
        aria-hidden
        className="flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-amber-200 via-orange-300 to-rose-300 text-6xl font-bold text-white shadow-xl shadow-orange-900/20 ring-4 ring-white/60 dark:ring-white/10"
      >
        {name.charAt(0)}
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] text-[var(--muted)]">{bio}</p>
    </header>
  );
}
