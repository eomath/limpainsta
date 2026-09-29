import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

const APP_LINKS = [
  { to: "/", label: "Analisar listas" },
  { to: "/exportar", label: "Exportar do Instagram" },
  { to: "/pedidos", label: "Pedidos pendentes" },
] as const;

const LEGAL_LINKS = [
  { to: "/privacidade", label: "Política de Privacidade" },
  { to: "/termos", label: "Termos de Uso" },
  { to: "/faq", label: "Perguntas frequentes" },
] as const;

function FooterColumn({ title, links }: { title: string; links: readonly { to: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card/50">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Instagram className="size-4 text-primary" />
            Quem não te segue de volta?
          </p>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
            Descubra quem não te segue de volta direto no seu navegador. Nada é enviado para
            servidores — suas listas ficam só no seu aparelho.
          </p>
        </div>
        <FooterColumn title="Ferramentas" links={APP_LINKS} />
        <FooterColumn title="Informações" links={LEGAL_LINKS} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-5 text-center text-xs text-muted-foreground sm:px-6 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Limpainsta. Todos os direitos reservados.</p>
          <p>Site independente, sem vínculo com o Instagram ou a Meta.</p>
        </div>
      </div>
    </footer>
  );
}
