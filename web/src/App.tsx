import { useState } from "react";
import { CaretakerDashboard } from "./components/CaretakerDashboard";
import { SeniorDashboard } from "./components/SeniorDashboard";
import { SocietyOpsDashboard } from "./components/SocietyOpsDashboard";
import {
  DUMMY_USERS,
  INITIAL_CARETAKER_STATUS,
  INITIAL_POSTS,
  SOCIETY_INFO,
} from "./data/mockBuildingData";
import type { CaretakerStatus, PostType, SocietyPost } from "./types/apnagate";
import { UserSwitcher } from "./components/UserSwitcher";

export default function App() {
  const [currentUserId, setCurrentUserId] = useState(DUMMY_USERS[0].userId);
  const [posts, setPosts] = useState<SocietyPost[]>(INITIAL_POSTS);
  const [caretakerStatus, setCaretakerStatus] = useState<CaretakerStatus>(
    INITIAL_CARETAKER_STATUS,
  );
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  const currentUser =
    DUMMY_USERS.find((u) => u.userId === currentUserId) ?? DUMMY_USERS[0];

  function handleCreatePost(
    postType: PostType,
    title: string,
    details: string,
    locationSpot?: string,
  ) {
    const newPost: SocietyPost = {
      postId: `p-${Date.now()}`,
      societyId: SOCIETY_INFO.societyId,
      authorId: currentUser.userId,
      authorName: currentUser.fullName,
      flatNo: currentUser.flatNo,
      postType,
      title,
      details,
      locationSpot,
      status: "open",
      participants: postType === "recreation" ? [currentUser.userId] : [],
      createdAt: new Date().toISOString(),
    };
    setPosts((prev) => [newPost, ...prev]);
    setBannerMessage(`Posted "${title}" to ${SOCIETY_INFO.name}.`);
  }

  function handleToggleJoin(postId: string) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.postId !== postId) return post;
        const exists = post.participants.includes(currentUser.userId);
        return {
          ...post,
          participants: exists
            ? post.participants.filter((id) => id !== currentUser.userId)
            : [...post.participants, currentUser.userId],
        };
      }),
    );
  }

  function handleAcceptHelp(postId: string) {
    setPosts((prev) =>
      prev.map((post) =>
        post.postId === postId ? { ...post, status: "accepted" } : post,
      ),
    );
    setBannerMessage(`Accepted task by ${currentUser.fullName}.`);
  }

  function handleResolvePost(postId: string) {
    setPosts((prev) =>
      prev.map((post) =>
        post.postId === postId ? { ...post, status: "completed" } : post,
      ),
    );
  }

  function handleTriggerUrgent() {
    handleCreatePost(
      "urgent",
      "Urgent Help Requested",
      `${currentUser.fullName} (Flat ${currentUser.flatNo}) requested immediate help.`,
    );
    setBannerMessage(
      "Urgent alert sent to linked family, approved contacts, and gate desk.",
    );
  }

  return (
    <main className="app-shell">
      <nav className="top-bar">
        <div>
          <strong>ApnaGate</strong> · {SOCIETY_INFO.name}
        </div>
        <UserSwitcher
          users={DUMMY_USERS}
          currentUserId={currentUserId}
          onSelectUser={setCurrentUserId}
        />
      </nav>

      {bannerMessage && <div className="banner">{bannerMessage}</div>}

      {currentUser.role === "senior" && (
        <SeniorDashboard
          currentUser={currentUser}
          caretakerStatus={caretakerStatus}
          posts={posts}
          onCreatePost={handleCreatePost}
          onToggleJoin={handleToggleJoin}
          onTriggerUrgent={handleTriggerUrgent}
        />
      )}

      {currentUser.role === "caretaker" && (
        <CaretakerDashboard
          currentUser={currentUser}
          status={caretakerStatus}
          onToggleDuty={() =>
            setCaretakerStatus((prev) => ({
              ...prev,
              isOnDuty: !prev.isOnDuty,
            }))
          }
          onToggleChecklist={(field) =>
            setCaretakerStatus((prev) => ({ ...prev, [field]: !prev[field] }))
          }
          onMarkAbsent={() => {
            setCaretakerStatus((prev) => ({ ...prev, isOnDuty: false }));
            setBannerMessage(
              "Absence flagged for family and volunteer backup queue.",
            );
          }}
        />
      )}

      {(currentUser.role === "member" ||
        currentUser.role === "volunteer" ||
        currentUser.role === "admin") && (
        <SocietyOpsDashboard
          currentUser={currentUser}
          users={DUMMY_USERS}
          posts={posts}
          caretakerStatus={caretakerStatus}
          onAcceptHelp={handleAcceptHelp}
          onToggleJoin={handleToggleJoin}
          onResolvePost={handleResolvePost}
        />
      )}
    </main>
  );
}
