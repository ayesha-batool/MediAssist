import Image from "next/image";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

const menuOptions = [
    {id: 1, name: 'Home', path: '/home' },
    {id: 2, name: 'History', path: '/history' },
    {id: 3, name: 'Pricing', path: '/pricing' },
    {id: 4, name: 'Profile', path: '/profile' },
];

export default function AppHeader() {
  return (
    <header className="flex items-center justify-between p-4 shadow-md px-6 md:px-20 lg:px-40">
      <Image src="/logo.svg" alt="Logo" width={100} height={100} />

      <nav className="hidden md:flex gap-12 items-center">
        {menuOptions.map((option) => (
          <Link
            key={option.id}
            href={option.path}
            className="hover:font-bold transition-all text-sm"
          >
            {option.name}
          </Link>
        ))}
      </nav>

      <UserButton />
    </header>
  );
}
