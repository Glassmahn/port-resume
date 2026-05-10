import { FiGithub, FiTwitter, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-border/40 transition-colors">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm font-semibold text-text tracking-tight">
          GlassMan<span className="text-accent">.</span>
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/Glassmahn" target="_blank" rel="noopener noreferrer" className="text-muted/60 hover:text-accent transition-colors">
            <FiGithub size="18" />
          </a>
          <a href="https://x.com/ifu_naya2" target="_blank" rel="noopener noreferrer" className="text-muted/60 hover:text-accent transition-colors">
            <FiTwitter size="18" />
          </a>
          <a href="mailto:glassman4664@gmail.com" className="text-muted/60 hover:text-accent transition-colors">
            <FiMail size="18" />
          </a>
        </div>
        <p className="text-xs text-muted/40">&copy; {new Date().getFullYear()} GlassMan. All rights reserved.</p>
      </div>
    </footer>
  );
}
