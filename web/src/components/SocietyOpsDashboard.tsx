import type {
  CaretakerStatus,
  SocietyPost,
  UserProfile,
} from "../types/apnagate";

import "./style.css";

interface SocietyOpsDashboardProps {
  currentUser: UserProfile;
  users: UserProfile[];
  posts: SocietyPost[];
  caretakerStatus: CaretakerStatus;
  onAcceptHelp: (postId: string) => void;
  onToggleJoin: (postId: string) => void;
  onResolvePost: (postId: string) => void;
}

export function SocietyOpsDashboard({
  currentUser,
  users,
  posts,
  caretakerStatus,
  onAcceptHelp,
  onToggleJoin,
  onResolvePost,
}: SocietyOpsDashboardProps) {
  const isLinkedFamily = Boolean(currentUser.linkedSeniorId);
  const canSeeLocation =
    caretakerStatus.isOnDuty &&
    caretakerStatus.approvedViewerIds.includes(currentUser.userId);

  const neighborPosts = posts.filter(
    (p) => p.postType === "help" || p.postType === "recreation",
  );

  return (
    <section className="ops-grid">
      {currentUser.role === "member" && isLinkedFamily && (
        <div className="card">
          <h3>Family Care Panel</h3>
          <p>
            Caretaker: {caretakerStatus.caretakerName} (
            {caretakerStatus.isOnDuty ? "On Duty" : "Off Duty"})
          </p>
          <p>
            Meals: {caretakerStatus.mealsDone ? "Done" : "Pending"} · Meds:{" "}
            {caretakerStatus.medsDone ? "Done" : "Pending"}
          </p>
          <p>
            Live GPS:{" "}
            {canSeeLocation && caretakerStatus.location
              ? `${caretakerStatus.location.lat}, ${caretakerStatus.location.lng}`
              : "Hidden (off-duty or not in approved viewer list)"}
          </p>
        </div>
      )}

      {currentUser.role === "member" && neighborPosts.length > 0 && (
        <div className="card">
          <h3>Building Help & Tea / Games</h3>
          {neighborPosts.map((post) => (
            <div key={post.postId} className="post-row">
              <strong>{post.title}</strong> — Flat {post.flatNo} ({post.status})
              <p>{post.details}</p>
              {post.postType === "help" && post.status === "open" && (
                <button type="button" onClick={() => onAcceptHelp(post.postId)}>
                  I Can Help
                </button>
              )}
              {post.postType === "recreation" && (
                <button type="button" onClick={() => onToggleJoin(post.postId)}>
                  I&apos;ll Join ({post.participants.length})
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {currentUser.role === "volunteer" && (
        <div className="card">
          <h3>Volunteer Task Queue</h3>
          {posts
            .filter((p) => p.status === "open")
            .map((post) => (
              <div key={post.postId} className="post-row">
                <strong>{post.title}</strong> · Flat {post.flatNo}
                <button type="button" onClick={() => onAcceptHelp(post.postId)}>
                  Take Task
                </button>
              </div>
            ))}
        </div>
      )}

      {currentUser.role === "admin" && (
        <div className="card">
          <h3>Society Admin & Gate Desk</h3>
          <p>Verified Residents in Building: {users.length}</p>
          {posts.map((post) => (
            <div key={post.postId} className="post-row">
              <strong>
                [{post.postType.toUpperCase()}] {post.title}
              </strong>{" "}
              — {post.status}
              {post.status !== "completed" && (
                <button
                  type="button"
                  onClick={() => onResolvePost(post.postId)}
                >
                  Mark Resolved
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
