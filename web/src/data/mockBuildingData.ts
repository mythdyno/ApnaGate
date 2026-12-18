import type {
  CaretakerStatus,
  SocietyPost,
  UserProfile,
} from "../types/apnagate";

export const SOCIETY_INFO = {
  societyId: "soc-shanti-a",
  name: "Shanti Enclave — Wing A",
  city: "Mumbai",
};

export const DUMMY_USERS: UserProfile[] = [
  {
    userId: "u-senior-1",
    societyId: "soc-shanti-a",
    fullName: "Ramesh Kulkarni",
    flatNo: "A-204",
    role: "senior",
    lastActiveAt: "2026-12-16T14:20:00Z",
  },
  {
    userId: "u-senior-2",
    societyId: "soc-shanti-a",
    fullName: "Meera Joshi",
    flatNo: "A-302",
    role: "senior",
    lastActiveAt: "2026-12-16T13:05:00Z",
  },
  {
    userId: "u-caretaker-1",
    societyId: "soc-shanti-a",
    fullName: "Sunita Pawar",
    flatNo: "A-204",
    role: "caretaker",
    linkedSeniorId: "u-senior-1",
    lastActiveAt: "2026-12-16T14:30:00Z",
  },
  {
    userId: "u-family-1",
    societyId: "soc-shanti-a",
    fullName: "Vikram Kulkarni",
    flatNo: "A-204",
    role: "member",
    linkedSeniorId: "u-senior-1",
    lastActiveAt: "2026-12-16T12:00:00Z",
  },
  {
    userId: "u-member-1",
    societyId: "soc-shanti-a",
    fullName: "Ananya Deshmukh",
    flatNo: "A-101",
    role: "member",
    lastActiveAt: "2026-12-16T11:45:00Z",
  },
  {
    userId: "u-volunteer-1",
    societyId: "soc-shanti-a",
    fullName: "Siddharth Nair",
    flatNo: "A-105",
    role: "volunteer",
    lastActiveAt: "2026-12-16T10:15:00Z",
  },
  {
    userId: "u-admin-1",
    societyId: "soc-shanti-a",
    fullName: "Rajesh Verma (Gate & Admin)",
    flatNo: "A-000",
    role: "admin",
    lastActiveAt: "2026-12-16T14:35:00Z",
  },
];

export const INITIAL_CARETAKER_STATUS: CaretakerStatus = {
  careLinkId: "link-a204",
  seniorId: "u-senior-1",
  caretakerName: "Sunita Pawar",
  isOnDuty: true,
  mealsDone: true,
  medsDone: true,
  approvedViewerIds: ["u-senior-1", "u-family-1", "u-admin-1"],
  location: {
    lat: 19.2288,
    lng: 72.8541,
    updatedAt: "2026-12-16T14:30:00Z",
  },
};

export const INITIAL_POSTS: SocietyPost[] = [
  {
    postId: "p-1",
    societyId: "soc-shanti-a",
    authorId: "u-senior-1",
    authorName: "Ramesh Kulkarni",
    flatNo: "A-204",
    postType: "recreation",
    title: "Evening Tea & Carrom",
    details:
      "Having tea and a casual game of carrom at 5:00 PM in the clubhouse.",
    eventTime: "5:00 PM",
    locationSpot: "Wing A Clubhouse",
    status: "open",
    participants: ["u-senior-1"],
    createdAt: "2026-12-16T13:30:00Z",
  },
  {
    postId: "p-2",
    societyId: "soc-shanti-a",
    authorId: "u-senior-2",
    authorName: "Meera Joshi",
    flatNo: "A-302",
    postType: "help",
    title: "Medicine Pickup from Gate Pharmacy",
    details:
      "Need one strip of blood pressure tablets brought up from the corner chemist.",
    status: "open",
    participants: [],
    createdAt: "2026-12-16T14:00:00Z",
  },
];
