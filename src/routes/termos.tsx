import { createFileRoute, Link } from "@tanstack/react-router";
import { FileCheck } from "lucide-react";

const TITLE = "Termos de Uso — Quem não te segue de volta?";
const DESCRIPTION =
  "Condições de uso do analisador: ferramenta gratuita e independente, sem vínculo com o Instagram ou a Meta, fornecida como está.";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://limpainsta.site/termos" },
    ],
    links: [{ rel: "canonical", href: "https://limpainsta.site/termos" }],
  }),
  component: TermosPage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function TermosPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
        <Link
          to="/"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          ← Voltar para o analisador
        </Link>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <FileCheck className="size-3.5 text-primary" />
          Uso livre e gratuito, com transparência sobre limites
        </p>
        <h1 className="text-gradient-brand mt-5 pb-1 text-3xl font-bold tracking-tight sm:text-4xl">
          Termos de Uso
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Em vigor a partir de 29 de setembro de 2026. Ao usar o site, você concorda com o que está
          descrito abaixo.
        </p>

        <Section title="1. O que o site faz">
          <p>
            O site compara duas listas que você mesmo fornece — quem te segue e quem você segue — e
            mostra quem está em uma e não está na outra. Tudo acontece no seu navegador, sem envio
            de dados. Também ajuda a organizar a lista de pedidos de seguir ainda pendentes.
          </p>
        </Section>

        <Section title="2. Site independente">
          <p>
            Este site <strong className="text-foreground">não é afiliado, patrocinado nem
            endossado</strong> pelo Instagram ou pela Meta. "Instagram" é uma marca da Meta
            Platforms, citada aqui apenas para indicar a origem dos arquivos analisados.
          </p>
        </Section>

        <Section title="3. O que o site não faz">
          <p>
            O site não pede sua senha, não acessa sua conta, não faz "deixar de seguir" ou seguir
            automático, não verifica perfis em massa e não consulta o Instagram em seu nome. Nenhuma
            ação é executada na sua conta — só analisamos os arquivos que você carrega.
          </p>
        </Section>

        <Section title="4. Fornecido como está">
          <p>
            A ferramenta é oferecida gratuitamente, "como está". Nos esforçamos para que as contagens
            sejam precisas, mas não garantimos resultados livres de erros — por isso, antes de tomar
            qualquer decisão (como deixar de seguir alguém), vale conferir o perfil abrindo-o no
            Instagram.
          </p>
        </Section>

        <Section title="5. Responsabilidade do usuário">
          <p>
            O uso do site é por sua conta e risco. Você é responsável pelas listas que carrega e por
            como usa os resultados. Lembre-se de que quem você decide seguir ou deixar de seguir é
            uma escolha sua — o site apenas aponta a diferença entre as listas.
          </p>
        </Section>

        <Section title="6. Limitação de responsabilidade">
          <p>
            Na máxima extensão permitida pela lei, não nos responsabilizamos por danos, perdas ou
            consequências decorrentes do uso (ou da impossibilidade de uso) do site, incluindo
            eventuais limitações impostas pelo Instagram a quem faz uso intenso de abertura de
            perfis.
          </p>
        </Section>

        <Section title="7. Alterações">
          <p>
            Podemos atualizar, mudar ou descontinuar o site a qualquer momento, e ajustar estes
            termos quando necessário. Mudanças importantes serão refletidas nesta página com a nova
            data de vigência.
          </p>
        </Section>

        <div className="mt-10 rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Tem dúvidas? Veja as{" "}
            <Link to="/faq" className="font-medium text-primary underline-offset-4 hover:underline">
              perguntas frequentes
            </Link>{" "}
            ou a{" "}
            <Link
              to="/privacidade"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Política de Privacidade
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
