import { Container } from "./ui";
import { profile, socialLinks } from "./data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.name}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {socialLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 hover:text-fg"
              >
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p>Lagos (WAT)</p>
      </Container>
    </footer>
  );
}
