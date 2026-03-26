import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-dvw bg-background/20 backdrop-blur-sm">
      <div className="flex items-center justify-between p-4 px-6 w-full max-w-6xl mx-auto">
        <Link href="/">
          <h1 className="text-2xl text-foreground font-bold hover:scale-105 transition-transform duration-200">
            Temp
          </h1>
        </Link>
      </div>
    </header>
  );
}
