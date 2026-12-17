import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links } from "@/data/links";

// 더미 데이터: 나중에 실제 내용으로 교체
const profile = {
  name: "김클로",
  bio: "세계 최강 바이브코더",
};

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16">
      <Profile name={profile.name} bio={profile.bio} />
      <LinkList links={links} />
    </main>
  );
}
