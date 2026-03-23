export default function Footer() {
  return (
    <footer className="border-t border-border/50 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © 2026 Alex Rivera. Built with React & Tailwind CSS.
        </p>
        <p className="text-xs text-muted-foreground/60">
          Designed & developed with 💜
        </p>
      </div>
    </footer>
  );
}
