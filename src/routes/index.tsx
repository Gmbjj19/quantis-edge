import { createFileRoute } from "@tanstack/react-router";
import Dashboard from "@/components/Dashboard";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [
      { title: "Santander • Painel Financeiro Inteligente" },
      { name: "description", content: "Painel financeiro administrativo premium: investimentos, movimentações, IA financeira e analytics em tempo real." },
      { property: "og:title", content: "Santander • Painel Financeiro Inteligente" },
      { property: "og:description", content: "Gestão patrimonial premium com insights de IA, demonstrativos e controle total." },
    ],
  }),
});
