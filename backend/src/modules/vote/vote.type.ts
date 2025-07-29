export interface VoteValues{
    user_id: string;
    votable_id: string;
    votable_type: "question" | "answer";
    vote_type: "up" | "down";
}