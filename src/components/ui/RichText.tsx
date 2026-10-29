/** Renders `**highlighted**` fragments of a dictionary string in the foreground color. */
export function RichText({ text, strongClassName = "text-fg" }: { text: string; strongClassName?: string }) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} className={strongClassName}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
