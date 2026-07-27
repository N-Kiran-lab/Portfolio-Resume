import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="transition-colors hover:text-amber">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
