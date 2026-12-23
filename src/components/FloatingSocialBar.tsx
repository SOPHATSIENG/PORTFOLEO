import { socialLinks } from "../data/profile";
export default function FloatingSocialBar() {
  return (
    <div className="flex gap-3">
      {socialLinks.map(({ href, label, icon: Icon }) => (
        <a className="round" key={label} href={href} aria-label={label}>
          <Icon />
        </a>
      ))}
    </div>
  );
}
