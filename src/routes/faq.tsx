import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleHelp } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const TITLE = "Perguntas frequentes — Quem não te segue de volta?";
const DESCRIPTION =
  "Tire dúvidas sobre o analisador: privacidade, arquivos do Instagram, listas divididas acima de 10 mil seguidores, perfis desativados e mais.";

interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "O site salva minhas listas ou meus dados?",
    answer: (
      <p>
        Não. Todo o processamento acontece dentro do seu navegador — as listas nunca saem do seu
        aparelho e nenhum servidor recebe nada. Quando você fecha ou recarrega a página, tudo que
        você colou é apagado automaticamente. Veja mais na{" "}
        <Link to="/privacidade" className="text-primary underline-offset-4 hover:underline">
          Política de Privacidade
        </Link>
        .
      </p>
    ),
  },
  {
    question: "Preciso fazer login ou cadastrar uma conta?",
    answer: (
      <p>
        Não. O site nunca pede seu e-mail, sua senha do Instagram nem nenhum cadastro. Se algum site
        pede sua senha para analisar seguidores, desconfie — este site nunca vai pedir.
      </p>
    ),
  },
  {
    question: "Como consigo minhas listas de seguidores?",
    answer: (
      <p>
        Pela exportação oficial do próprio Instagram. Temos um guia passo a passo mostrando como
        pedir o arquivo e como chegar até os .json dentro do .zip:{" "}
        <Link to="/exportar" className="text-primary underline-offset-4 hover:underline">
          veja como exportar do Instagram →
        </Link>
      </p>
    ),
  },
  {
    question: "O que significa “não te seguem de volta”?",
    answer: (
      <p>
        São os perfis que aparecem em <strong className="text-foreground">quem você segue</strong>,
        mas não aparecem em <strong className="text-foreground">quem te segue</strong>. Ou seja:
        você segue essas contas, mas elas não te seguem de volta.
      </p>
    ),
  },
  {
    question: "Tenho mais de 10 mil seguidores e a lista veio dividida em vários arquivos. E agora?",
    answer: (
      <p>
        É normal: o Instagram divide os seguidores em partes de até 10 mil —{" "}
        <code className="font-mono text-foreground">followers_1.json</code>,{" "}
        <code className="font-mono text-foreground">followers_2.json</code>,{" "}
        <code className="font-mono text-foreground">followers_3.json</code>… Carregue{" "}
        <strong className="text-foreground">todos juntos</strong> na caixa "Quem te segue"
        (segure Ctrl ou Shift e clique em cada arquivo). Assim a conta sai correta — se faltar um
        arquivo, o resultado fica errado.
      </p>
    ),
  },
  {
    question: "Por que o Instagram mostra “Esta página não está disponível” quando abro um perfil?",
    answer: (
      <p>
        Isso geralmente significa que o perfil foi{" "}
        <strong className="text-foreground">desativado ou excluído</strong> — nesse caso, ele não é
        alguém que deixou de te seguir (o Instagram só remove a conta das listas em uma exportação
        futura). Também pode ser um @ que mudou de nome. A lista é apenas um retrato do dia em que
        o arquivo foi gerado.
      </p>
    ),
  },
  {
    question: "Por que não aparecem as fotos dos perfis?",
    answer: (
      <p>
        O Instagram bloqueia o acesso que outros sites fazem às fotos de perfil, então não existe
        um jeito confiável de exibi-las aqui. Por isso, cada perfil recebe um ícone automático com
        a inicial do @ em um círculo colorido — a cor é sempre a mesma para o mesmo perfil, o que
        ajuda a reconhecê-lo na lista.
      </p>
    ),
  },
  {
    question: "Vocês fazem deixar de seguir ou seguir automático?",
    answer: (
      <p>
        Não. Para isso seria necessário pedir sua senha e usar automação, o que{" "}
        <strong className="text-foreground">quebra as regras do Instagram</strong> e costuma levar
        a bloqueios ou até à suspensão da conta. O site apenas analisa as listas que você carrega —
        ele não age na sua conta de jeito nenhum.
      </p>
    ),
  },
  {
    question: "Dá para ver os pedidos de seguir que ainda não aceitei?",
    answer: (
      <p>
        Sim! Temos uma ferramenta própria para isso:{" "}
        <Link to="/pedidos" className="text-primary underline-offset-4 hover:underline">
          ver pedidos pendentes →
        </Link>{" "}
        Ela lê o arquivo de pedidos do export oficial e mostra quem ainda está esperando sua
        aprovação, com busca e lista navegável.
      </p>
    ),
  },
  {
    question: "O site é oficial do Instagram?",
    answer: (
      <p>
        Não. É um projeto independente, sem vínculo com o Instagram ou com a Meta. Usamos apenas os
        arquivos que o próprio Instagram te entrega quando você pede seus dados — nada é consultado
        fora do seu aparelho.
      </p>
    ),
  },
  {
    question: "Funciona no celular?",
    answer: (
      <p>
        Sim. O site funciona em qualquer navegador, no computador e no celular. A exportação dos
        arquivos também pode ser feita pelo celular — o guia em{" "}
        <Link to="/exportar" className="text-primary underline-offset-4 hover:underline">
          /exportar
        </Link>{" "}
        tem uma aba específica com os passos no celular.
      </p>
    ),
  },
  {
    question: "Quanto custa?",
    answer: (
      <p>
        Nada. O site é <strong className="text-foreground">gratuito</strong> e não tem plano pago,
        assinatura nem anúncios de terceiros. Não pedimos pagamento por nada.
      </p>
    ),
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://limpainsta.site/faq" },
    ],
    links: [{ rel: "canonical", href: "https://limpainsta.site/faq" }],
  }),
  component: FaqPage,
});

function FaqPage() {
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
          <CircleHelp className="size-3.5 text-primary" />
          Respostas rápidas para as dúvidas mais comuns
        </p>
        <h1 className="text-gradient-brand mt-5 pb-1 text-3xl font-bold tracking-tight sm:text-4xl">
          Perguntas frequentes
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
          Tudo o que costumam perguntar sobre o analisador — privacidade, arquivos do Instagram,
          listas divididas, perfis desativados e mais.
        </p>

        <Accordion type="single" collapsible className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-xl border border-border bg-card px-4"
            >
              <AccordionTrigger className="text-left text-sm font-medium text-foreground hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-10 rounded-xl border border-border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Não achou sua resposta? Veja a{" "}
            <Link
              to="/privacidade"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Política de Privacidade
            </Link>{" "}
            ou os{" "}
            <Link to="/termos" className="font-medium text-primary underline-offset-4 hover:underline">
              Termos de Uso
            </Link>
            , ou{" "}
            <Link to="/" className="font-medium text-primary underline-offset-4 hover:underline">
              volte ao analisador
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
