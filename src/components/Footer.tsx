const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-foreground/[0.06]">
      <div className="container max-w-5xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-lg font-bold tracking-tight">ITINΛ</span>
            <p className="mt-1 text-xs text-muted-foreground">
              Intelligence Through Innovation and Neural Automation
            </p>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Twitter</a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-foreground/[0.06] text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ITINΛ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
