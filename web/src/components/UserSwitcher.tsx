import { useState } from "react";
import type { UserProfile } from "../types/apnagate";

interface UserSwitcherProps {
  users: UserProfile[];
  currentUserId: string;
  onSelectUser: (userId: string) => void;
}

export function UserSwitcher({
  users,
  currentUserId,
  onSelectUser,
}: UserSwitcherProps) {
  const [open, setOpen] = useState(false);
  const currentUser = users.find((u) => u.userId === currentUserId) ?? users[0];

  return (
    <div className="user-switcher">
      <button
        type="button"
        className="user-switcher-btn"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {currentUser.fullName} ({currentUser.role} · {currentUser.flatNo}) ▾
      </button>

      {open && (
        <div className="user-switcher-menu" role="listbox">
          {users.map((user) => {
            const active = user.userId === currentUserId;
            return (
              <button
                key={user.userId}
                type="button"
                role="option"
                aria-selected={active}
                className={`user-switcher-item ${active ? "is-active" : ""}`}
                onClick={() => {
                  onSelectUser(user.userId);
                  setOpen(false);
                }}
              >
                {user.fullName} ({user.role} · {user.flatNo})
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
