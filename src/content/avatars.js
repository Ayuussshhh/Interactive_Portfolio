export const avatars = [
  {
    id: "situation",
    name: "Situation",
    duty: "The moment he was stuck, and what happened next.",
    prompt: "What was he stuck on when Atlas started?",
    color: "#8f3d32",
  },
  {
    id: "decision",
    name: "Decision",
    duty: "What is allowed to decide, and what the model is refused.",
    prompt: "What is allowed to decide?",
    color: "#1f3a5f",
  },
  {
    id: "work",
    name: "Work",
    duty: "What shipped, who it was with, and how the pieces connect.",
    prompt: "How do these projects connect?",
    color: "#2f4a3c",
  },
  {
    id: "ayush",
    name: "Ayush",
    duty: "He answers as himself, including how he would take your problem apart.",
    prompt: "What role fits him?",
    color: "#1a1814",
  },
]

export function avatarById(id) {
  return avatars.find((item) => item.id === id) ?? avatars[3]
}
