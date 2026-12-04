/* Material Symbols Rounded, the icon system named in the style guide.
   `name` is the ligature, e.g. "dashboard", "credit_card", "shield_person". */
export function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-rounded leading-none ${className}`}
      style={{ fontSize: `${size}px` }}
    >
      {name}
    </span>
  );
}
