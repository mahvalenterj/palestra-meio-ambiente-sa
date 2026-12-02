// Blocos reutilizados em várias seções.

export function Eyebrow({ children, className = "" }) {
  return (
    <p
      className={`my-4 max-w-[55ch] text-sm font-bold tracking-[.12em] text-destaque uppercase ${className}`}
    >
      {children}
    </p>
  );
}

export function Paragraph({ children, className = "" }) {
  return <p className={`my-4 max-w-[55ch] ${className}`}>{children}</p>;
}

export function Photo({ className = "", ...props }) {
  return <img className={`block w-full rounded-2xl ${className}`} {...props} />;
}

export function H2({ children, className = "", ...props }) {
  return (
    <h2
      className={`my-[.3em] font-serif text-[clamp(1.8rem,4.2vw,2.8rem)] leading-[1.08] font-bold ${className}`}
      {...props}
    >
      {children}
    </h2>
  );
}

const variants = {
  primary:
    "bg-link text-white hover:bg-[#0f4a2b] shadow-[0_6px_18px_-6px_rgba(20,89,52,.7)]",
  whats: "bg-[#1f9d55] text-white hover:bg-[#188046]",
  outline: "border-2 border-link bg-transparent text-link hover:bg-link/10",
  light: "bg-white text-link hover:bg-rodape-link",
};

export function Button({ href, variant = "primary", children, className = "", ...rest }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center no-underline transition ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

export function WhatsIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.9.9-3-.2-.3a8.2 8.2 0 1 1 6.9 3.8Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.6.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.700 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.6-.3Z" />
    </svg>
  );
}
