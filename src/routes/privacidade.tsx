import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";

const TITLE = "Política de Privacidade — Quem não te segue de volta?";
const DESCRIPTION =
  "Suas listas de seguidores são analisadas apenas no seu navegador. Este site não coleta, armazena nem envia nenhum dado pessoal.";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://limpainsta.site/privacidade" },
    ],
    links: [{ rel: "canonical", href: "https://limpainsta.site/privacidade" }],
  }),
  component: PrivacidadePage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

function PrivacidadePage() {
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
          <ShieldCheck className="size-3.5 text-primary" />
          Suas listas nunca saem do seu aparelho
        </p>
        <h1 className="text-gradient-brand mt-5 pb-1 text-3xl font-bold tracking-tight sm:text-4xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Em vigor a partir de 29 de setembro de 2026. Em resumo: <strong className="text-foreground">não coletamos nada</strong> —
          nem listas, nem e-mails, nem informações sobre você.
        </p>

        <Section title="1. Nenhum dado é enviado para servidores">
          <p>
            Todo o funcionamento do site acontece dentro do seu próprio navegador. As listas de
            seguidores e de quem você segue são lidas, comparadas e exibidas localmente, no seu
            aparelho. Elas nunca são transmitidas para nenhum servidor nosso ou de terceiros.
          </p>
          <p>
            Quando você fecha ou recarrega a página, tudo que você colou é apagado automaticamente —
            não existe nenhum banco de dados com as suas informações.
          </p>
        </Section>

        <Section title="2. Não pedimos cadastro, login ou e-mail">
          <p>
            O site não tem conta, não pede senha do Instagram e não pede e-mail. Nenhum formulário
            seu é armazenado em lugar nenhum.
          </p>
        </Section>

        <Section title="3. Os arquivos que você carrega">
          <p>
            Os arquivos do Instagram (<strong className="text-foreground">followers_1.json</strong>,{" "}
            <strong className="text-foreground">following.json</strong> e similares) são abertos
            apenas no seu navegador, para extrair os nomes de usuário. Esse arquivo nunca é enviado
            para a internet — a leitura acontece inteiramente no seu aparelho.
          </p>
        </Section>

        <Section title="4. Cookies e rastreamento">
          <p>
            O site não usa cookies de análise, publicidade ou rastreamento. Não instalamos
            ferramentas de métricas de terceiros que coletem dados sobre você.
          </p>
        </Section>

        <Section title="5. Compartilhamento com terceiros">
          <p>
            Como nenhum dado pessoal é coletado, também não há nada para compartilhar, vender ou
            repass a ninguém.
          </p>
        </Section>

        <Section title="6. Seus direitos (LGPD)">
          <p>
            Como não coletamos nem armazenamos dados pessoais, não existe informação sua para
            consultar, corrigir ou excluir — já que nada fica guardado. Você mantém controle total:
            o que você cola no site existe apenas na memória do seu navegador e desaparece quando a
            página é fechada.
          </p>
        </Section>

        <Section title="7. Mudanças nesta política">
          <p>
            Se algum dia o funcionamento mudar a ponto de coletar dados, esta página será atualizada
            e a nova data de vigência aparecerá aqui.
          </p>
        </Section>

        <div className="mt-10 rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Ficou com dúvida? Confira as{" "}
            <Link to="/faq" className="font-medium text-primary underline-offset-4 hover:underline">
              perguntas frequentes
            </Link>{" "}
            ou leia os{" "}
            <Link to="/termos" className="font-medium text-primary underline-offset-4 hover:underline">
              Termos de Uso
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
