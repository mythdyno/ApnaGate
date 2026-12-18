export type UserRole =
  | "senior"
  | "caretaker"
  | "member"
  | "volunteer"
  | "admin";

export type PostType = "help" | "recreation" | "issue" | "urgent";

export type PostStatus = "open" | "accepted" | "completed";

export interface UserProfile {
  userId: string;
  societyId: string;
  fullName: string;
  flatNo: string;
  role: UserRole;
  linkedSeniorId?: string;
  lastActiveAt: string;
}

export interface CaretakerStatus {
  careLinkId: string;
  seniorId: string;
  caretakerName: string;
  isOnDuty: boolean;
  mealsDone: boolean;
  medsDone: boolean;
  approvedViewerIds: string[];
  location?: {
    lat: number;
    lng: number;
    updatedAt: string;
  };
}

export interface SocietyPost {
  postId: string;
  societyId: string;
  authorId: string;
  authorName: string;
  flatNo: string;
  postType: PostType;
  title: string;
  details: string;
  audioUrl?: string;
  eventTime?: string;
  locationSpot?: string;
  status: PostStatus;
  participants: string[];
  createdAt: string;
}
