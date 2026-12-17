import { Link } from "@tanstack/react-router";

export default function HeaderLanding() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <span className="font-display text-xl tracking-tight">
          chinaloh<span className="text-primary">.</span>
        </span>
        <Link to="/login">
          <span className="text-sm text-muted-foreground hover:text-foreground">
            Iniciar Sesion
          </span>
        </Link>
      </header>
    </>
  );
}
