import { businessConfig } from "../config/businessConfig";
import { siteConfig } from "../config/siteConfig";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} {businessConfig.name} —{" "}
        {siteConfig.footer.text}
      </p>
    </footer>
  );
}
