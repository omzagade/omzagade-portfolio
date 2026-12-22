import { ArrowUpRight } from "lucide-react";
import Magnetic from "./Magnetic.jsx";
import { PLACEHOLDER } from "../../data/content.js";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full text-[0.95rem] font-medium transition-[background,color,border-color,box-shadow] duration-500 ease-[var(--ease-cine)] select-none";

const variants = {
  primary:
    "bg-snow text-ink hover:bg-white hover:shadow-[0_0_0_6px_rgba(61,123,255,0.22),0_10px_40px_-8px_rgba(61,123,255,0.6)]",
  ghost: "glass text-snow hover:border-volt-soft/60 hover:bg-white/10",
};

const sizes = {
  md: "h-12 px-6",
  sm: "h-10 px-5 text-sm",
};

/**
 * Link or button. Links whose href is the PLACEHOLDER do nothing until you add a real URL.
 */
export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon,
  arrow = false,
  magnetic = true,
  className = "",
  ...rest
}) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const isPlaceholder = href === PLACEHOLDER;

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          size={16}
          className="transition-transform duration-500 ease-[var(--ease-cine)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  const handleClick = (e) => {
    if (isPlaceholder) e.preventDefault();
    onClick?.(e);
  };

  const el = href ? (
    <a
      href={href}
      onClick={handleClick}
      className={cls}
      {...(isPlaceholder ? { title: "Placeholder link. Add your URL in src/data/content.js" } : {})}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      {...rest}
    >
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls} {...rest}>
      {content}
    </button>
  );

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}
