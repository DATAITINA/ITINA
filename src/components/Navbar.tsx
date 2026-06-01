import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-foreground/[0.06] bg-background/80 backdrop-blur-xl">
      <div className="container max-w-5xl flex items-center justify-between h-16 px-6">
        <span className="text-lg font-bold tracking-tight">ITINΛ</span>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Product</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</a>
        </div>
        <Button variant="outline" size="sm">
          Get Access
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
