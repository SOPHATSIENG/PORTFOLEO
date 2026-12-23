import ScrollToTop from "./ScrollToTop";
import { profile } from "../data/profile";
export default function Footer() {
  return (
    <footer role="contentinfo" className="wrap flex justify-between items-center py-8">
      © {new Date().getFullYear()} {profile.name}
      <ScrollToTop />
    </footer>
  );
}
