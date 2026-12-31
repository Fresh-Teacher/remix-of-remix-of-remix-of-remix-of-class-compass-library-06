import { Link } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";
import { NavigationDrawer } from "./NavigationDrawer";
import { WoodenTopBar } from '@/components/navigation/wooden-top-bar';
import { BrandSlogan } from "@/components/shared/brand-slogan";
import { QuickSearch } from "./QuickSearch";
const logoUrl = 'https://pub-7b75faf17883423fb426cb533f205a42.r2.dev/media/842704b8-cf3d-4027-9ece-26062d11f87f/freshflix-logo.png';

export function Navbar() {
  return (
    <WoodenTopBar fixed menu={<NavigationDrawer />}
      brand={<Link to="/freshflix" aria-label="FreshFlix home" className="library-brand freshflix-logo-brand"><img src={logoUrl} width={715} height={167} alt="FreshFlix" className="freshflix-nav-logo" /><BrandSlogan className="library-brand-caption" /></Link>}
      actions={<><QuickSearch /><ThemeToggle /></>} />
  );
}
