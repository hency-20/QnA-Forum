export interface Comment{
    user_id: string,
    comment_id: string,
    comment_type: "question" | "answer",
    content: string
}