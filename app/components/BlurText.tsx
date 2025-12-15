"use client";

interface BlurTextProps {
  text: string;
  isSharp?: boolean;
  href?: string;
  className?: string;
}

export default function BlurText({
  text,
  isSharp = false,
  href,
  className,
}: BlurTextProps) {
  const style = {
    filter: isSharp ? "blur(0px)" : "blur(6px)",
    transition: "filter 0.3s ease",
  };

  const hoverStyle = `
    .blur-text:hover {
      filter: blur(0px);
    }
  `;

  const content = (
    <>
      <style>{hoverStyle}</style>
      <span
        className={`blur-text ${className ?? ""}`}
        style={style}
      >
        {text}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ textDecoration: "underline", color: "blue" }}
      >
        {content}
      </a>
    );
  }

  return content;
}
