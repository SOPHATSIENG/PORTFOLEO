import { FiMoreHorizontal } from "react-icons/fi";
import type { IconType } from "react-icons";
type Props = {
  label: string;
  items: { image: string }[];
  icon: IconType;
  onSelect: () => void;
};
export default function PortfolioFolder({
  label,
  items,
  icon: Seal,
  onSelect,
}: Props) {
  const previews = items.map((item) => item.image).filter(Boolean);
  return (
    <a
      className="folder"
      href="#projects"
      onClick={onSelect}
      aria-label={label + " (" + items.length + ")"}
    >
      <span className="folder-back" aria-hidden />
      {Array.from({ length: 4 }, (_, i) => (
        <span className="sheet" key={i} aria-hidden>
          {previews[i] ? (
            <img src={previews[i]} alt="" loading="lazy" />
          ) : (
            <span className="paper">
              <Seal />
            </span>
          )}
        </span>
      ))}
      <span className="folder-front" aria-hidden />
      <span className="folder-label">
        <strong>{items.length}</strong>
        {label}
      </span>
      <span className="more">
        <FiMoreHorizontal />
      </span>
    </a>
  );
}
