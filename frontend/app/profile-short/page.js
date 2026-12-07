import ProfileDocumentShort from "@/components/profile/ProfileDocumentShort";
import PrintToolbar from "@/components/profile/PrintToolbar";
import "../profile/profile.css";

export const metadata = {
  title: "Company Overview | Csolve Technology",
  description:
    "Short company profile for Csolve Technology — digital transformation partner across Africa.",
};

export default function ProfileShortPage() {
  return (
    <main className="profile-shell">
      <PrintToolbar fullProfileHref="/profile" />
      <ProfileDocumentShort />
    </main>
  );
}
