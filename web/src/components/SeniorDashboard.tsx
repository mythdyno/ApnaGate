import { useState } from "react";
import type {
  CaretakerStatus,
  PostType,
  SocietyPost,
  UserProfile,
} from "../types/apnagate";

import "./style.css";

interface SeniorDashboardProps {
  currentUser: UserProfile;
  caretakerStatus?: CaretakerStatus;
  posts: SocietyPost[];
  onCreatePost: (
    postType: PostType,
    title: string,
    details: string,
    locationSpot?: string,
  ) => void;
  onToggleJoin: (postId: string) => void;
  onTriggerUrgent: () => void;
}

export function SeniorDashboard({
  currentUser,
  caretakerStatus,
  posts,
  onCreatePost,
  onToggleJoin,
  onTriggerUrgent,
}: SeniorDashboardProps) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [postType, setPostType] = useState<PostType>("help");
  const [locationSpot, setLocationSpot] = useState("Clubhouse");

  const canViewCaretaker =
    caretakerStatus &&
    caretakerStatus.seniorId === currentUser.userId &&
    caretakerStatus.approvedViewerIds.includes(currentUser.userId);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onCreatePost(
      postType,
      title.trim(),
      details.trim() || "Voice note attached (English MVP)",
      locationSpot,
    );
    setTitle("");
    setDetails("");
  }

  return (
    <section className="senior-mode">
      <header className="senior-header">
        <h2>
          Welcome, {currentUser.fullName} ({currentUser.flatNo})
        </h2>
        {canViewCaretaker ? (
          <p className="status-pill">
            Caretaker: {caretakerStatus.caretakerName} —{" "}
            {caretakerStatus.isOnDuty ? "On Duty" : "Off Duty"}
          </p>
        ) : (
          <p className="status-pill">
            Activity tracked automatically from your usage
          </p>
        )}
      </header>

      <div className="urgent-row">
        <button type="button" className="btn-urgent" onClick={onTriggerUrgent}>
          Urgent Help (Alert Family & Gate)
        </button>
      </div>

      <form className="card voice-card" onSubmit={handleSubmit}>
        <h3>Post Request or Tea / Games Invite</h3>
        <div className="type-buttons">
          <button type="button" onClick={() => setPostType("help")}>
            Ask for Help
          </button>
          <button type="button" onClick={() => setPostType("recreation")}>
            Tea & Games
          </button>
          <button type="button" onClick={() => setPostType("issue")}>
            Building Issue
          </button>
        </div>

        <input
          type="text"
          placeholder="Short title (e.g., Need BP tablets from gate)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Details or voice transcript..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        {postType === "recreation" && (
          <input
            type="text"
            placeholder="Spot (e.g., Wing A Clubhouse)"
            value={locationSpot}
            onChange={(e) => setLocationSpot(e.target.value)}
          />
        )}
        <button type="submit" className="btn-primary">
          Post to Building Board
        </button>
      </form>

      <div className="feed-list">
        <h3>Active Building Posts</h3>
        {posts.map((post) => {
          const joined = post.participants.includes(currentUser.userId);
          return (
            <article key={post.postId} className="card">
              <span className="badge">{post.postType.toUpperCase()}</span>
              <h4>{post.title}</h4>
              <p>{post.details}</p>
              <small>
                {post.authorName} · Flat {post.flatNo}
              </small>
              {post.postType === "recreation" &&
                post.authorId === currentUser.userId && (
                  <small className="muted">
                    Hosting ({post.participants.length} going)
                  </small>
                )}
              {post.postType === "recreation" &&
                post.authorId !== currentUser.userId && (
                  <button
                    type="button"
                    onClick={() => onToggleJoin(post.postId)}
                  >
                    I&apos;ll Join ({post.participants.length})
                  </button>
                )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
