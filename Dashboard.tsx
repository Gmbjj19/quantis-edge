import { motion } from "framer-motion";
import {
  ArrowUpRight,
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  Target,
  Receipt,
  CreditCard,
  LineChart as LineIcon,
  Sparkles,
  Bell,
  Search,
  Settings,
  Plus,
  Filter,
  Download,
  Eye,
  EyeOff,
  Home,
  QrCode,
  Barcode,
  ArrowLeftRight,
  Smartphone,
  Menu,
  LayoutGrid,
  ChevronRight,
  Pencil,
  Brain,
  RefreshCw,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import logo from "@/assets/santander-logo.png";
import logoWhite from "@/assets/santander-logo-white.png";
import { useEffect, useState } from "react";

const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const investmentSeries = [
  { m: "Jan", v: 12000 },
  { m: "Fev", v: 12450 },
  { m: "Mar", v: 13100 },
  { m: "Abr", v: 13800 },
  { m: "Mai", v: 14600 },
  { m: "Jun", v: 15200 },
  { m: "Jul", v: 15700 },
  { m: "Ago", v: 16200 },
  { m: "Set", v: 16839.59 },
];

const cashFlow = [
  { m: "Mai", entradas: 8200, saidas: 5400 },
  { m: "Jun", entradas: 9100, saidas: 5800 },
  { m: "Jul", entradas: 8800, saidas: 6100 },
  { m: "Ago", entradas: 9600, saidas: 5900 },
  { m: "Set", entradas: 10250, saidas: 6320 },
];

const categories = [
  { name: "Alimentação", value: 1820, color: "oklch(0.65 0.23 28)" },
  { name: "Moradia", value: 2400, color: "oklch(0.45 0.18 28)" },
  { name: "Transporte", value: 980, color: "oklch(0.78 0.16 80)" },
  { name: "Lazer", value: 620, color: "oklch(0.66 0.16 152)" },
  { name: "Saúde", value: 500, color: "oklch(0.55 0.15 250)" },
];

const movements = [
  { desc: "Aplicação CDB Santander", cat: "Investimento", val: 800, type: "in", date: "Hoje, 09:42", inst: "Santander" },
  { desc: "Mercado Público", cat: "Alimentação", val: -342.8, type: "out", date: "Hoje, 08:10", inst: "Cartão Black" },
  { desc: "Salário", cat: "Entrada", val: 9800, type: "in", date: "Ontem, 18:00", inst: "TED" },
  { desc: "Energia Elétrica", cat: "Moradia", val: -284.1, type: "out", date: "Ontem, 14:23", inst: "Débito Auto" },
  { desc: "Rendimento CDB", cat: "Rendimento", val: 119.4, type: "in", date: "12 Mai, 00:01", inst: "Santander" },
  { desc: "Uber", cat: "Transporte", val: -42.5, type: "out", date: "11 Mai, 22:18", inst: "Pix" },
];

const insights = [
  { icon: TrendingUp, title: "Rendimentos +12%", desc: "Seus rendimentos cresceram 12% este mês comparado a Agosto.", tone: "success" },
  { icon: PiggyBank, title: "Economia recorde", desc: "Você economizou R$ 1.430 a mais que no mês anterior.", tone: "primary" },
  { icon: Target, title: "Projeção patrimônio", desc: "No ritmo atual, seu patrimônio dobra em ~5,2 anos.", tone: "primary" },
  { icon: Receipt, title: "Atenção: Lazer", desc: "Gastos com lazer subiram 28%. Considere ajustar o orçamento.", tone: "warning" },
];

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

const LS_KEY = "santander-flashcard-v2";

// Modo IA: CDI ~1.05% a.m. acumulado em 4 meses + leve variação inteligente
function recalcAI(base: number) {
  const taxaMensal = 0.0105;
  const meses = 4;
  const projetado = base * (Math.pow(1 + taxaMensal, meses) - 1);
  const variacao = 1 + Math.sin(Date.now() / 86_400_000) * 0.015;
  return Math.round(projetado * variacao * 100) / 100;
}

export default function Dashboard() {
  const now = useClock();

  // Nome do cliente autenticado (fallback quando não há sessão).
  const userName =
    (typeof window !== "undefined" && window.localStorage.getItem("user.name")) ||
    "Gil Márcio";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? "")
    .join("");
  const hour = now.getHours();
  const greeting =
    hour >= 5 && hour < 12 ? "Bom dia" : hour >= 12 && hour < 18 ? "Boa tarde" : "Boa noite";


  const [patrimonio, setPatrimonio] = useState<number>(22907.71);
  const [investimento, setInvestimento] = useState<number>(2700);
  const [rendimento, setRendimento] = useState<number>(1042.9);
  const [crescimento, setCrescimento] = useState<number>(6.02);
  const [aiMode, setAiMode] = useState<boolean>(false);
  const [editOpen, setEditOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const money = (v: number) => (hidden ? "R$ ••••••" : brl(v));
  const [draftPat, setDraftPat] = useState<string>("22907.71");
  const [draftInv, setDraftInv] = useState<string>("2700");
  const [draftRend, setDraftRend] = useState<string>("1042.90");
  const [draftCresc, setDraftCresc] = useState<string>("6.02");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (typeof p.patrimonio === "number") setPatrimonio(p.patrimonio);
        if (typeof p.investimento === "number") setInvestimento(p.investimento);
        if (typeof p.rendimento === "number") setRendimento(p.rendimento);
        if (typeof p.crescimento === "number") setCrescimento(p.crescimento);
        if (typeof p.aiMode === "boolean") setAiMode(p.aiMode);
      }
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(
      LS_KEY,
      JSON.stringify({ patrimonio, investimento, rendimento, crescimento, aiMode })
    );
  }, [patrimonio, investimento, rendimento, crescimento, aiMode]);

  useEffect(() => {
    if (aiMode) setRendimento(recalcAI(investimento));
  }, [aiMode, investimento]);

  const total = patrimonio;
  const saldoConta = 4318.52;
  const limiteDisp = 8500;
  const faturaAtual = 1286.4;
  const limiteCartao = 15000;

  const openEdit = () => {
    setDraftPat(String(patrimonio));
    setDraftInv(String(investimento));
    setDraftRend(String(rendimento));
    setDraftCresc(String(crescimento));
    setEditOpen(true);
  };

  const saveEdit = () => {
    const pat = Number(String(draftPat).replace(",", "."));
    const inv = Number(String(draftInv).replace(",", "."));
    const rend = Number(String(draftRend).replace(",", "."));
    const cresc = Number(String(draftCresc).replace(",", "."));
    if (isNaN(pat) || pat < 0) return toast.error("Patrimônio inválido");
    if (isNaN(inv) || inv < 0) return toast.error("Valor investido inválido");
    if (isNaN(rend) || rend < 0) return toast.error("Rendimento inválido");
    if (isNaN(cresc)) return toast.error("Crescimento inválido");
    const finalRend = aiMode ? recalcAI(inv) : rend;
    setPatrimonio(pat);
    setInvestimento(inv);
    setRendimento(finalRend);
    setCrescimento(cresc);
    setEditOpen(false);
    toast.success("Saldo atualizado", { description: `Novo patrimônio: ${brl(pat)}` });
  };

  const toggleAI = (v: boolean) => {
    setAiMode(v);
    if (v) {
      const novo = recalcAI(investimento);
      setRendimento(novo);
      setDraftRend(String(novo));
      toast.success("Modo IA ativado", { description: "Rendimentos recalculados via CDI projetado." });
    } else {
      toast("Modo manual ativado", { description: "Edite os valores livremente." });
    }
  };

  return (
    <div className="min-h-screen bg-background gradient-hero">
      {/* HEADER */}
      {/* MOBILE HEADER (estilo app Santander) */}
      <header className="gradient-primary text-primary-foreground md:hidden">
        <div className="flex items-center justify-between px-5 pt-5">
          <div className="flex min-w-0 items-center gap-2"><button aria-label="Menu" className="grid shrink-0 h-10 w-10 place-items-center rounded-full bg-white/10"><Menu className="h-5 w-5" /></button>
            <img src={logoWhite} alt="Santander" className="h-7 w-auto drop-shadow-sm" />
          </div>
          <div className="flex items-center gap-2">
            <button aria-label={hidden ? "Mostrar valores" : "Ocultar valores"} onClick={() => setHidden((h) => !h)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
              {hidden ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
            <button aria-label="Notificações" className="relative grid h-10 w-10 place-items-center rounded-full bg-white/10">
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary-foreground" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-3 px-5 pb-14 pt-4">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary-foreground text-base font-bold text-primary">{initials || "U"}</div>
          <div className="min-w-0">
            <div className="text-sm opacity-90">{greeting},</div>
            <div className="truncate text-xl font-bold">{userName}</div>
          </div>
        </div>
      </header>

      <header className="sticky top-0 z-40 hidden border-b border-border/60 bg-background/80 backdrop-blur-xl md:block">
        <div className="mx-auto flex max-w-[1480px] items-center gap-6 px-6 py-3">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Santander" className="h-8 w-auto" />
          </div>


          <div className="ml-4 hidden flex-1 md:flex">
            <div className="relative w-full max-w-2xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                placeholder="Buscar movimentações, investimentos, categorias…"
                className="w-full rounded-full border border-border bg-secondary/60 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-primary/40 focus:bg-background focus:shadow-elegant"
              />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right md:block">
              <div className="text-xs text-muted-foreground">
                {now.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" })}
              </div>
              <div className="font-mono text-sm font-medium tabular-nums">
                {now.toLocaleTimeString("pt-BR")}
              </div>
            </div>
            <button className="relative grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:bg-accent transition-colors">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
            </button>
            <button aria-label={hidden ? "Mostrar valores" : "Ocultar valores"} onClick={() => setHidden((h) => !h)} className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:bg-accent transition-colors">
              {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card hover:bg-accent transition-colors">
              <Settings className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-3 rounded-full border border-border bg-card py-1 pl-1 pr-3">
              <div className="grid h-8 w-8 place-items-center rounded-full gradient-primary text-primary-foreground text-sm font-semibold">
                {initials || "U"}
              </div>
              <div className="hidden sm:block max-w-[160px]">
                <div className="truncate text-sm font-semibold leading-tight">{userName}</div>
                <div className="text-[11px] text-muted-foreground leading-tight">Cliente</div>
              </div>

            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1480px] px-4 pb-28 pt-5 sm:px-6 md:py-8">
        {/* TITLE */}
        <div className="mb-6 hidden flex-wrap items-end justify-between gap-4 md:mb-8 md:flex">
          <div className="hidden md:block">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Visão geral</div>
            <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
              <span className="block max-w-[80vw] truncate md:inline md:max-w-none">
                {greeting}, <span className="text-gradient">{userName}</span>
              </span>
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Resumo do seu patrimônio • atualizado em tempo real
            </p>

          </div>
          <div className="hidden gap-2 md:flex">
            <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent">
              <Filter className="h-4 w-4" /> Filtrar
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:bg-accent">
              <Download className="h-4 w-4" /> Exportar
            </button>
            <button className="inline-flex items-center gap-2 rounded-full gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-elegant hover:shadow-glow transition-shadow">
              <Plus className="h-4 w-4" /> Nova movimentação
            </button>
          </div>
        </div>

        {/* SALDO EM CONTA (estilo app Santander) */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 -mt-14 mb-5 rounded-2xl bg-card p-5 shadow-card md:hidden"
        >
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Conta corrente</span>
            <button onClick={() => setHidden((h) => !h)} aria-label="Alternar saldo">
              {hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <div className="mt-1 text-3xl font-bold tracking-tight">{money(saldoConta)}</div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-sm">
            <span className="text-muted-foreground">Limite disponível {money(limiteDisp)}</span>
            <button className="font-semibold text-primary" onClick={() => toast("Extrato", { description: "Em breve" })}>Ver extrato</button>
          </div>
        </motion.section>

        {/* AÇÕES RÁPIDAS (estilo app Santander) */}
        <div className="-mx-4 mb-5 overflow-x-auto px-4 md:hidden [scrollbar-width:none]">
          <div className="flex gap-3">
            {[
              { label: "Pix", icon: QrCode },
              { label: "Pagar", icon: Barcode },
              { label: "Transferir", icon: ArrowLeftRight },
              { label: "Recarga", icon: Smartphone },
              { label: "Investir", icon: PiggyBank },
              { label: "Cartões", icon: CreditCard },
            ].map((a) => (
              <button key={a.label} className="flex w-[72px] shrink-0 flex-col items-center gap-2" onClick={() => toast(a.label, { description: "Em breve" })}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-card text-primary shadow-soft active:scale-95 transition-transform">
                  <a.icon className="h-6 w-6" />
                </span>
                <span className="text-xs font-medium">{a.label}</span>
              </button>
            ))}
          </div>
        </div>


        {/* CARTÕES + OFERTA (mobile) */}
        <section className="mb-5 md:hidden">
          <div className="mb-2 flex items-center justify-between px-1">
            <h2 className="text-base font-bold">Meus cartões</h2>
            <button className="text-sm font-semibold text-primary">Ver todos</button>
          </div>
          <div className="rounded-2xl bg-card p-4 shadow-card">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl gradient-primary p-3 text-primary-foreground shadow-elegant">
                <div className="text-[10px] font-semibold uppercase tracking-wider opacity-90">Black</div>
                <div className="absolute bottom-3 left-3 font-mono text-[11px] tracking-widest">•••• 4821</div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs text-muted-foreground">Fatura atual</div>
                <div className="text-lg font-bold">{money(faturaAtual)}</div>
                <div className="text-xs text-muted-foreground">Vence dia 10</div>
              </div>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary" style={{ width: `${Math.round((faturaAtual / limiteCartao) * 100)}%` }} />
            </div>
            <div className="mt-1 text-[11px] text-muted-foreground">Limite total {money(limiteCartao)}</div>
          </div>

          <div className="mt-4 flex items-center gap-4 overflow-hidden rounded-2xl gradient-primary p-5 text-primary-foreground shadow-elegant">
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider opacity-90">Para você</div>
              <div className="mt-1 text-base font-bold leading-snug">Seu dinheiro rendendo mais com CDB 110% do CDI</div>
              <button className="mt-3 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-primary" onClick={() => toast("Investir", { description: "Em breve" })}>Quero investir</button>
            </div>
            <LineIcon className="h-14 w-14 shrink-0 opacity-80" />
          </div>
        </section>

        {/* HERO GRID */}
        <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
          {/* FLASHCARD */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <motion.div
              role="button"
              tabIndex={0}
              aria-label="Editar Saldo e Investimento"
              onClick={openEdit}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openEdit();
                }
              }}
              whileHover={{ scale: 1.01, boxShadow: "0 20px 60px -20px rgba(0,0,0,0.35)" }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              className="group relative cursor-pointer overflow-hidden rounded-3xl gradient-primary p-5 text-primary-foreground sm:p-8 shadow-elegant outline-none ring-0 focus-visible:ring-2 focus-visible:ring-white/70 hover:ring-1 hover:ring-white/40"
            >
              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-black/20 blur-3xl" />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] opacity-90">
                    <Sparkles className="h-3.5 w-3.5" /> Saldo • Investimento Atual
                  </div>
                  <motion.div
                    key={total}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="mt-3 flex items-baseline gap-3"
                  >
                    <div className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">{money(total)}</div>
                  </motion.div>
                  <div className="mt-2 text-sm opacity-90">Patrimônio Atual Total</div>
                </div>
              </div>

              <div className="relative mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
                <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm sm:p-4 border border-white/10">
                  <div className="text-[11px] uppercase tracking-wider opacity-80">Total Investido Hoje</div>
                  <div className="mt-1 truncate text-base font-semibold sm:text-xl">{money(investimento)}</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 backdrop-blur-sm sm:p-4 border border-white/10">
                  <div className="text-[11px] uppercase tracking-wider opacity-80">Rendimento</div>
                  <div className="mt-1 truncate text-base font-semibold sm:text-xl">{hidden ? money(0) : `+${brl(rendimento)}`}</div>
                </div>
                <div className="col-span-2 rounded-2xl bg-white/10 p-3 backdrop-blur-sm sm:col-span-1 sm:p-4 border border-white/10">
                  <div className="text-[11px] uppercase tracking-wider opacity-80">Crescimento</div>
                  <div className="mt-1 flex items-center gap-1 text-base font-semibold sm:text-xl">
                    <TrendingUp className="h-4 w-4" /> +{crescimento.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%
                  </div>
                </div>
              </div>

              <div className="relative mt-5 h-16 sm:mt-6 sm:h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={investmentSeries} margin={{ left: 0, right: 0, top: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="white" stopOpacity={0.5} />
                        <stop offset="100%" stopColor="white" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke="white" strokeWidth={2} fill="url(#g1)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* EDIT DIALOG */}
            <Dialog open={editOpen} onOpenChange={setEditOpen}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Pencil className="h-4 w-4 text-primary" /> Editar Saldo & Investimento
                  </DialogTitle>
                  <DialogDescription>
                    Atualize manualmente ou ative o modo IA para cálculo automático.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-2">
                  <div className="flex items-center justify-between rounded-xl border border-border bg-secondary/40 p-3">
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm font-semibold">Inteligência Artificial</div>
                        <div className="text-xs text-muted-foreground">Rendimento calculado automaticamente</div>
                      </div>
                    </div>
                    <Switch checked={aiMode} onCheckedChange={toggleAI} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pat">Patrimônio atual (R$)</Label>
                    <Input id="pat" type="number" step="0.01" value={draftPat} onChange={(e) => setDraftPat(e.target.value)} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inv">Total investido hoje (R$)</Label>
                    <Input id="inv" type="number" step="0.01" value={draftInv} onChange={(e) => setDraftInv(e.target.value)} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rend" className={aiMode ? "text-muted-foreground" : ""}>
                      Rendimento (R$){aiMode && <span className="text-[11px]"> — gerenciado pela IA</span>}
                    </Label>
                    <Input
                      id="rend"
                      type="number"
                      step="0.01"
                      value={aiMode ? recalcAI(Number(draftInv) || 0).toFixed(2) : draftRend}
                      onChange={(e) => setDraftRend(e.target.value)}
                      disabled={aiMode}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cresc">Crescimento (%)</Label>
                    <Input id="cresc" type="number" step="0.01" value={draftCresc} onChange={(e) => setDraftCresc(e.target.value)} />
                  </div>

                  <div className="rounded-xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 p-3">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Novo patrimônio</div>
                    <div className="mt-1 text-2xl font-bold text-primary">
                      {brl(Number(String(draftPat).replace(",", ".")) || 0)}
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setEditOpen(false)}>Cancelar</Button>
                  <Button onClick={saveEdit} className="gradient-primary text-primary-foreground">Salvar alterações</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </motion.div>


          {/* IA INSIGHTS */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="grid h-9 w-9 place-items-center rounded-xl gradient-primary text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold">IA Financeira</div>
                  <div className="text-[11px] text-muted-foreground">Insights automatizados</div>
                </div>
              </div>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">Ao vivo</span>
            </div>
            <div className="mt-5 space-y-3">
              {insights.map((i) => (
                <div
                  key={i.title}
                  className="group flex gap-3 rounded-2xl border border-border/60 bg-secondary/40 p-3 transition hover:border-primary/30 hover:bg-accent"
                >
                  <div
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
                      i.tone === "success"
                        ? "bg-success/15 text-success"
                        : i.tone === "warning"
                        ? "bg-warning/20 text-warning-foreground"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <i.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">{i.title}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2">{i.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* SECONDARY CARDS */}
        <div className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:gap-4 lg:grid-cols-3">
          {[
            { label: "Entradas do mês", value: 2700, delta: 8.2, icon: ArrowUpRight, up: true },
            { label: "Saídas do mês", value: 230, delta: -4.6, icon: TrendingDown, up: false },
            { label: "Saldo disponível", value: 22907.71, delta: 6.02, icon: Wallet, up: true },
          ].map((c, idx) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 * idx }}
              className="group min-w-0 rounded-2xl border border-border bg-card p-4 shadow-soft last:col-span-2 lg:last:col-span-1 sm:p-5 transition hover:-translate-y-0.5 hover:shadow-elegant"
            >
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {c.label}
                </div>
                <div className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-foreground/70 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <c.icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-3 truncate text-lg font-bold tracking-tight sm:text-2xl">{money(c.value)}</div>
              <div
                className={`mt-1 inline-flex items-center gap-1 text-xs font-medium ${
                  c.up ? "text-success" : "text-primary"
                }`}
              >
                {c.up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {c.delta > 0 ? "+" : ""}
                {c.delta}% vs mês anterior
              </div>
            </motion.div>
          ))}
        </div>

        {/* CHARTS */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Patrimônio</div>
                <h3 className="text-lg font-semibold">Evolução Patrimonial</h3>
              </div>
              <div className="flex gap-1 rounded-full bg-secondary p-1 text-xs">
                {["1M", "3M", "6M", "1A", "Tudo"].map((p, i) => (
                  <button
                    key={p}
                    className={`rounded-full px-3 py-1 transition ${
                      i === 3 ? "bg-card shadow-soft font-semibold" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <AreaChart data={investmentSeries}>
                  <defs>
                    <linearGradient id="gp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.65 0.23 28)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="oklch(0.65 0.23 28)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 286)" vertical={false} />
                  <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "oklch(0.5 0.01 286)", fontSize: 12 }} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "oklch(0.5 0.01 286)", fontSize: 12 }}
                    tickFormatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid oklch(0.92 0.005 286)",
                      boxShadow: "0 10px 30px -10px oklch(0.55 0.24 27.5 / 0.15)",
                    }}
                    formatter={(v: any) => brl(Number(v))}
                  />
                  <Area type="monotone" dataKey="v" stroke="oklch(0.592 0.235 27.5)" strokeWidth={2.5} fill="url(#gp)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Distribuição</div>
            <h3 className="text-lg font-semibold">Gastos por Categoria</h3>
            <div className="mt-2 h-52">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={categories} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={3} stroke="none">
                    {categories.map((c) => (
                      <Cell key={c.name} fill={c.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: any) => brl(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.005 286)" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2">
              {categories.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    <span className="text-foreground/80">{c.name}</span>
                  </div>
                  <span className="font-medium tabular-nums">{brl(c.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Fluxo</div>
                <h3 className="text-lg font-semibold">Receitas vs Despesas</h3>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success"/>Entradas</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary"/>Saídas</span>
              </div>
            </div>
            <div className="mt-4 h-64">
              <ResponsiveContainer>
                <BarChart data={cashFlow} barCategoryGap={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.005 286)" vertical={false}/>
                  <XAxis dataKey="m" tickLine={false} axisLine={false} tick={{ fill: "oklch(0.5 0.01 286)", fontSize: 12 }}/>
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: "oklch(0.5 0.01 286)", fontSize: 12 }} tickFormatter={(v)=>`R$ ${(v/1000).toFixed(0)}k`}/>
                  <Tooltip formatter={(v: any) => brl(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid oklch(0.92 0.005 286)" }}/>
                  <Bar dataKey="entradas" fill="oklch(0.66 0.16 152)" radius={[8,8,0,0]} />
                  <Bar dataKey="saidas" fill="oklch(0.592 0.235 27.5)" radius={[8,8,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Goals */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Metas</div>
                <h3 className="text-lg font-semibold">Objetivos financeiros</h3>
              </div>
              <Target className="h-5 w-5 text-primary"/>
            </div>
            <div className="mt-4 space-y-5">
              {[
                { name: "Reserva de emergência", cur: 24000, goal: 30000 },
                { name: "Viagem Europa", cur: 6800, goal: 18000 },
                { name: "Investimentos 2026", cur: 16839, goal: 50000 },
              ].map((g)=>{
                const pct = Math.round((g.cur/g.goal)*100);
                return (
                  <div key={g.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{g.name}</span>
                      <span className="text-muted-foreground tabular-nums">{pct}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full gradient-primary"
                      />
                    </div>
                    <div className="mt-1 flex justify-between text-[11px] text-muted-foreground tabular-nums">
                      <span>{brl(g.cur)}</span>
                      <span>{brl(g.goal)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* MOVEMENTS TABLE */}
        <div className="mt-6 rounded-3xl border border-border bg-card shadow-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-6">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Movimentações</div>
              <h3 className="text-lg font-semibold">Últimas transações</h3>
            </div>
            <div className="flex gap-2">
              {["Tudo","Entradas","Saídas","Investimentos","Rendimentos"].map((t,i)=>(
                <button key={t} className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${i===0?"bg-primary text-primary-foreground":"bg-secondary text-muted-foreground hover:text-foreground"}`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-border">
            {movements.map((m) => (
              <div key={m.desc} className="grid grid-cols-12 items-center gap-4 px-6 py-4 hover:bg-accent/40 transition-colors">
                <div className="col-span-6 flex items-center gap-3 md:col-span-5">
                  <div className={`grid h-10 w-10 place-items-center rounded-xl ${m.type==="in" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}`}>
                    {m.type==="in" ? <ArrowUpRight className="h-4 w-4"/> : <CreditCard className="h-4 w-4"/>}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{m.desc}</div>
                    <div className="text-xs text-muted-foreground">{m.inst}</div>
                  </div>
                </div>
                <div className="hidden col-span-2 text-xs text-muted-foreground md:block">
                  <span className="rounded-full bg-secondary px-2 py-1">{m.cat}</span>
                </div>
                <div className="hidden col-span-2 text-xs text-muted-foreground md:block">{m.date}</div>
                <div className={`col-span-5 text-right text-sm font-semibold tabular-nums md:col-span-2 ${m.val>0?"text-success":"text-foreground"}`}>
                  {m.val>0?"+":""}{brl(m.val)}
                </div>
                <div className="col-span-1 flex justify-end">
                  <ChevronRight className="h-4 w-4 text-muted-foreground"/>
                </div>
              </div>
            ))}
          </div>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Santander • Painel Financeiro Inteligente</div>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse"/>
            Sessão segura • criptografia ativa
          </div>
        </footer>
      </main>

      {/* BOTTOM NAV (mobile) */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card/95 backdrop-blur-xl md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <div className="grid grid-cols-5">
          {[
            { label: "Início", icon: Home, active: true },
            { label: "Investir", icon: LineIcon },
            { label: "Pix", icon: QrCode },
            { label: "Cartões", icon: CreditCard },
            { label: "Mais", icon: LayoutGrid },
          ].map((n) => (
            <button key={n.label} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${n.active ? "text-primary" : "text-muted-foreground"}`}>
              <n.icon className="h-5 w-5" />
              {n.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
