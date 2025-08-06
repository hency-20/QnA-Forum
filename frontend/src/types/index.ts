export interface Signup {
  name: string;
  email: string;
  password: string;
}

export interface Login {
  email: string;
  password: string;
}

export interface Profile{
  name: string,
  bio: string,
  img_url: string
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  img: string
}

export interface LoginResponse {
  data: User;
}

export interface AskQuestionFormValues {
  title: string;
  description: string;
  tags: string[];
}

export interface Tag {
  id: string;
  name: string;
}

export interface QuestionWithTags {
  id: string;
  user_id: string;
  title: string;
  description: string;
  is_closed: boolean;
  createdAt: string;
  tags: Tag[];
}

export interface QuestionResponse {
  id: string;
  user_id: string;
  title: string;
  description: string;
  is_closed: boolean;
  createdAt: string;
  upvotes: number;
  downvotes: number;
  current_vote: "up" | "down" | "null";
  user: UserQ;
  answers: Answer[];
  comments: CommentQ[];
  tags: TagQ[];
}
export interface UserQ {
  id: string;
  name: string;
}

export interface Answer {
  id: string;
  user_id: string;
  question_id: string;
  content: string;
  createdAt: string;
  user: UserQ;
  upvotes: number;
  downvotes: number;
  current_vote: "up" | "down" | "null";
  comments: CommentQ[];
  votes: Vote[];
}

export interface CommentQ {
  id: string;
  user_id: string;
  comment_id: string;
  comment_type: "question" | "answer";
  content: string;
  createdAt: string;
}
export interface Vote {
  id: string;
  user_id: string;
  votable_id: string;
  votable_type: "question" | "answer";
  vote_type: "up" | "down";
}

export interface TagQ {
  id: string;
  name: string;
  createdAt: string;
}

export interface RecentUser{
  id: string,
  name: string,
  email: string,
  createdAt: string
}

export interface AdminDash{
  totalUsers: string,
  totalQuestions: string,
  totalAnswers: string,
  closedQuestions: string,
  recentUsers: RecentUser[]
}