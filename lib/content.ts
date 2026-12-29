/** Site content. Edit this file to add projects and articles. */
export type Entry = { title: string; summary: string; href?: string };

export const projects: Entry[] = [
  { title: "PulsarAI", summary: "Python security library that guards AI apps against prompt injection and unsafe tool calls." },
  { title: "NumRS", summary: "A linear algebra library written in Rust." },
  { title: "White-box crypto module", summary: "A software security module built on white-box cryptography." },
];

export const writing: Entry[] = [];
