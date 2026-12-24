
import { useState, type ReactNode } from "react";
import { Phone } from "lucide-react";
import "./SocialDock.css";

type Social = {
  name: string;
  icon: "whatsapp" | "phone" | "facebook" | "instagram" | "x";
  url: string;
};

const socials: Social[] = [
  { name: "WhatsApp", icon: "whatsapp", url: "https://wa.me/918138890370" },
  { name: "Call", icon: "phone", url: "tel:+918138890370" },
  { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/profile.php?id=61591328671132" },
  { name: "Instagram", icon: "instagram", url: "https://instagram.com/_brand_loop" },
  { name: "X", icon: "x", url: "https://x.com/brandloop__" },
];

const icons: Record<Exclude<Social["icon"], "phone">, ReactNode> = {
  whatsapp: (
    <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4Z" />
  ),
  facebook: (
    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V4a20 20 0 0 0-2.4-.1c-2.4 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8h3.3Z" />
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
    </>
  ),
  x: (
    <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.6 6.4 21H3.3l7.3-8.4L2.8 3h6.4l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.3 4.9H6.5L17.8 19Z" />
  ),
};

function SocialIcon({ type }: { type: Social["icon"] }) {
  if (type === "phone") return <Phone size={21} />;

  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill={type === "facebook" || type === "x" ? "currentColor" : "none"}
      stroke={type === "facebook" || type === "x" ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {type === "whatsapp" ? (
        <>
          <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4Z" />
          <path d="M8.5 8.2c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.5l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4-.1.6.5.9 1.3 1.7 2.2 2.2.2.1.4.1.6-.1l.8-.9c.2-.2.4-.3.7-.2l1.8.9c.3.1.4.3.4.5 0 .3-.1 1.1-.7 1.5-.5.5-1.3.7-2 .5-1.2-.3-2.8-1.1-4.3-2.5-1.4-1.3-2.4-3-2.7-4.1-.3-.8 0-1.5.5-2.1Z" />
        </>
      ) : (
        icons[type]
      )}
    </svg>
  );
}

export default function SocialDock() {
  const [active, setActive] = useState<number>(0);

  return (
    <div
      className="social-dock"
      onMouseLeave={() => setActive(0)}
    >
      {socials.map((social, index) => (
        <a
          key={social.name}
          href={social.url}
          target={index > 1 ? "_blank" : undefined}
          rel={index > 1 ? "noopener noreferrer" : undefined}
          aria-label={social.name}
          title={social.name}
          className={`social-dock__item ${
            active === index ? "is-active" : ""
          }`}
          onMouseEnter={() => setActive(index)}
          onFocus={() => setActive(index)}
          onClick={() => setActive(index)}
        >
          <SocialIcon type={social.icon} />
        </a>
      ))}
    </div>
  );
}
