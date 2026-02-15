import React from "react";

export default function CoachFeedback({ message, result }) {
  let feedback = message || "Play a move to get live coaching tips.";
  let tone = "neutral";

  if (result?.yours === "win") {
    feedback = "Victory! Well played.";
    tone = "good";
  } else if (result?.yours === "loss") {
    feedback = "Defeat. Review your blunders and hanging-piece moments for improvement.";
    tone = "bad";
  } else if (result?.yours === "draw") {
    tone = "neutral";
  } else if (/blunder|hanging/i.test(feedback)) {
    tone = "bad";
  } else if (/mistake|inaccuracy/i.test(feedback)) {
    tone = "warn";
  } else if (/best|good|excellent/i.test(feedback)) {
    tone = "good";
  }

  const toneClass =
    tone === "bad"
      ? "text-rose-200"
      : tone === "warn"
      ? "text-amber-200"
      : tone === "good"
      ? "text-emerald-200"
      : "text-neutral-200";

  return <div className={`text-sm leading-relaxed ${toneClass}`}>{feedback}</div>;
}
