import ProfileDocument from "@/components/profile/ProfileDocument";
import PrintToolbar from "@/components/profile/PrintToolbar";
import "./profile.css";

export const metadata = {
  title: "Company Profile | Csolve Technology",
  description:
    "Csolve Technology enterprise company profile — digital transformation partner for businesses, government, and communities across Africa.",
};

export default function ProfileRoutePage() {
  return (
    <main className="profile-shell">
      <PrintToolbar shortProfileHref="/profile-short" />
      <ProfileDocument />
    </main>
  );
}
