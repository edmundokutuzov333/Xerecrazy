import { createContext, useContext, useEffect, useMemo, useState, type CSSProperties, type PropsWithChildren } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Cpu, Gamepad2,
 Headphones, Instagram, Monitor, PackageCheck, Plus, RotateCcw,
  Search, ShieldCheck, ShoppingBag, Sparkles, Truck, X,
} from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { importedProducts } from "@/lib/imported-products";
import { builderSteps } from "@/lib/builder-data";
import { formatMT } from "@/lib/builder-logic";
import { MenuBar, type MenuItem } from "@/components/ui/glow-menu";
import { PcStage } from "@/components/pc-stage";
import { FlutedGlassBackground } from "@/components/fluted-glass-background";
import { XerecrazyMark } from "@/components/xerecrazy-mark";

export type StorePage = "home" | "catalog" | "builder" | "deals" | "brands" | "pcs" | "components" | "peripherals";
type Product = (typeof importedProducts)[number];
type CartLine = { href: string; quantity: number };
type BuildLine = { step: number; id: string };
type Quote = { currency: string; subtotal: number; formattedSubtotal: string; items: { key: string; title: string; quantity: number; lineTotal: number }[]; whatsappUrl: string };
type BrandContext = {
  products: Product[];
  cart: CartLine[];
  quote: Quote | null;
  quoteError: string;
  quotePending: boolean;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product) => void;
  changeQuantity: (href: string, by: number) => void;
  requestQuote: (build?: BuildLine[]) => void;
};
const BrandStore = createContext<BrandContext | null>(null);
const INSTAGRAM = "https://www.instagram.com/xerecrazy.solutions.store/";
const WHATSAPP = "https://wa.me/258879151736";
const menuItems: MenuItem[] = [
  { icon: Gamepad2, label: "Início", href: "/", gradient: "radial-gradient(circle,rgba(23,133,255,.35),transparent 72%)", iconColor: "#55b5ff" },
  { icon: ShoppingBag, label: "Explorar", href: "/loja", gradient: "radial-gradient(circle,rgba(232,8,0,.34),transparent 72%)", iconColor: "#ff695d" },
  { icon: Cpu, label: "Montar PC", href: "/monte-o-seu-pc", gradient: "radial-gradient(circle,rgba(226,183,113,.35),transparent 72%)", iconColor: "#e2b771" },
  { icon: Sparkles, label: "Destaques", href: "/deals", gradient: "radial-gradient(circle,rgba(220,167,146,.32),transparent 72%)", iconColor: "#dca792" },
  { icon: PackageCheck, label: "Marcas", href: "/marcas", gradient: "radial-gradient(circle,rgba(137,60,22,.38),transparent 72%)", iconColor: "#e78f58" },
];

function useBrandStore() {
  const context = useContext(BrandStore);
  if (!context) throw new Error("A experiência Xerecrazy precisa do contexto da loja.");
  return context;
}

export function BrandExperience({ children }: PropsWithChildren) {
  const location = useLocation();
  const [products, setProducts] = useState<Product[]>(importedProducts);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartReady, setCartReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteError, setQuoteError] = useState("");
  const [quotePending, setQuotePending] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("xerecrazy-cart-v1");
      if (raw) {
        const saved: unknown = JSON.parse(raw);
        if (Array.isArray(saved)) {
          setCart(saved.filter((line): line is CartLine =>
            typeof line === "object" && line !== null &&
            typeof (line as CartLine).href === "string" &&
            Number.isInteger((line as CartLine).quantity) &&
            (line as CartLine).quantity > 0,
          ));
        }
      }
    } catch {
      window.localStorage.removeItem("xerecrazy-cart-v1");
    }
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (cartReady) window.localStorage.setItem("xerecrazy-cart-v1", JSON.stringify(cart));
  }, [cart, cartReady]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/catalog", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Catálogo de servidor indisponível.");
        const data = await response.json() as { products?: Product[] };
        if (Array.isArray(data.products) && data.products.length > 0) setProducts(data.products);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.warn("A carregar catálogo local enquanto a API não responde.", error);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    setQuote(null);
    setQuoteError("");
  }, [location.pathname]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const existing = current.find((item) => item.href === product.href);
      if (!existing) return [...current, { href: product.href, quantity: 1 }];
      if (existing.quantity >= 5) return current;
      return current.map((item) => item.href === product.href ? { ...item, quantity: item.quantity + 1 } : item);
    });
    setQuote(null);
    setQuoteError("");
  };

  const changeQuantity = (href: string, by: number) => {
    setCart((current) => current
      .map((item) => item.href === href ? { ...item, quantity: item.quantity + by } : item)
      .filter((item) => item.quantity > 0 && item.quantity <= 5));
    setQuote(null);
    setQuoteError("");
  };

  const requestQuote = async (build: BuildLine[] = []) => {
    if (cart.length === 0 && build.length === 0) {
      setQuoteError("Adiciona um produto ou escolhe peças no montador para preparar a cotação.");
      return;
    }
    setQuotePending(true);
    setQuote(null);
    setQuoteError("");
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ cart, build }),
      });
      const data = await response.json() as { quote?: Quote; error?: string };
      if (!response.ok || !data.quote) throw new Error(data.error ?? "Não foi possível preparar a cotação.");
      setQuote(data.quote);
    } catch (error) {
      setQuoteError(error instanceof Error ? error.message : "Não foi possível preparar a cotação.");
    } finally {
      setQuotePending(false);
    }
  };

  const context = useMemo<BrandContext>(() => ({
    products, cart, quote, quoteError, quotePending, cartOpen, setCartOpen,
    addToCart, changeQuantity, requestQuote,
  }), [products, cart, quote, quoteError, quotePending, cartOpen, addToCart, changeQuantity, requestQuote]);

  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  return (
    <BrandStore.Provider value={context}>
      <div className="brand-experience">
        <FlutedGlassBackground />
        <div className="brand-topline">
          <span><span className="status-led" /> Gaming solutions · Maputo × África do Sul</span>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer">Segue a missão <ArrowUpRight size={13} /></a>
        </div>
        <header className="brand-header">
          <a className="brand-lockup" href="/" aria-label="Xerecrazy, página inicial">
            <XerecrazyMark className="brand-lockup__mark" />
            <span><strong>XERECRAZY</strong><small>GAMING SOLUTIONS</small></span>
          </a>
          <nav className="brand-header__links" aria-label="Secções">
            <a href="/loja">Inventário</a>
            <a href="/d/pcs-gaming">PCs & setups</a>
            <a href="/d/perifericos">Periféricos</a>
            <a href="/monte-o-seu-pc">Montador 3D</a>
          </nav>
          <div className="brand-header__actions">
            <a className="icon-button brand-header__social" href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram Xerecrazy"><Instagram /></a>
            <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={"Abrir carrinho, " + cartCount + " artigos"}>
              <ShoppingBag size={17} /><span>Carrinho</span><b>{cartCount}</b>
            </button>
          </div>
        </header>

        <main className="brand-main">{children}</main>

        <footer className="brand-footer">
          <div className="brand-footer__emblem"><XerecrazyMark className="brand-footer__mark" /><span>Do setup ao jogo perfeito.</span></div>
          <div className="brand-footer__story">
            <span className="eyebrow">Rotas abertas</span>
            <p>Peças originais e encomendas de lojas seleccionadas da África do Sul para Moçambique.</p>
            <div className="supplier-links">
              <a href="https://www.evetech.co.za/" target="_blank" rel="noreferrer">Evetech <ArrowUpRight /></a>
              <a href="https://www.wootware.co.za/" target="_blank" rel="noreferrer">Wootware <ArrowUpRight /></a>
              <a href="https://www.firstshop.co.za/" target="_blank" rel="noreferrer">FirstShop <ArrowUpRight /></a>
              <a href="https://www.takealot.com/" target="_blank" rel="noreferrer">Takealot <ArrowUpRight /></a>
            </div>
          </div>
          <div className="brand-footer__contact">
            <span className="eyebrow">Fala com a equipa</span>
            <a className="footer-whatsapp" href={WHATSAPP + "?text=Ol%C3%A1%20Xerecrazy%2C%20quero%20saber%20mais%20sobre%20um%20setup."} target="_blank" rel="noreferrer">WhatsApp directo <ArrowUpRight /></a>
            <span>Maputo · Matola · Moçambique</span>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer">@xerecrazy.solutions.store</a>
          </div>
        </footer>
        <MenuBar items={menuItems} />

        {cartOpen && <div className="cart-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="cart-drawer__head">
              <div><span className="eyebrow">A tua próxima máquina</span><h2 id="cart-title">Carrinho <span>{cartCount}</span></h2></div>
              <button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Fechar carrinho"><X /></button>
            </div>
            <div className="cart-drawer__body">
              {cart.length === 0 ? <div className="empty-cart"><ShoppingBag /><h3>A caixa ainda está vazia.</h3><p>Explora o inventário e guarda as peças que te chamarem.</p><button className="button button--primary" onClick={() => { setCartOpen(false); window.location.assign("/loja"); }}>Abrir inventário <ArrowRight /></button></div> :
                cart.map((line) => {
                  const product = products.find((item) => item.href === line.href);
                  if (!product) return null;
                  return <article className="cart-line" key={line.href}>
                    <div className="cart-line__image"><img src={product.image} alt="" /></div>
                    <div className="cart-line__copy"><strong>{product.title}</strong><span>{product.price}</span><div className="quantity-stepper">
                      <button onClick={() => changeQuantity(line.href, -1)} aria-label="Diminuir quantidade"><ChevronLeft /></button><span>{line.quantity}</span><button onClick={() => changeQuantity(line.href, 1)} aria-label="Aumentar quantidade"><Plus /></button>
                    </div></div>
                    <button className="icon-button cart-line__remove" onClick={() => changeQuantity(line.href, -line.quantity)} aria-label={"Remover " + product.title}><X /></button>
                  </article>;
                })}
            </div>
            <div className="cart-drawer__foot">
              <p>O servidor confirma os preços indicativos. Disponibilidade, compatibilidade e entrega são confirmadas pela equipa antes de fechares a compra.</p>
              <button className="button button--primary button--wide" onClick={() => requestQuote()} disabled={!cart.length || quotePending}>
                {quotePending ? "A calcular no servidor…" : "Preparar cotação"} <ArrowRight />
              </button>
              {quoteError && <p className="form-message form-message--error" role="alert">{quoteError}</p>}
              {quote && <div className="quote-result" aria-live="polite">
                <div><span>Subtotal indicativo</span><strong>{quote.formattedSubtotal}</strong></div>
                <p>{quote.items.length} {quote.items.length === 1 ? "linha" : "linhas"} confirmadas no catálogo Xerecrazy.</p>
                <a className="button button--whatsapp button--wide" href={quote.whatsappUrl} target="_blank" rel="noreferrer">Confirmar no WhatsApp <ArrowUpRight /></a>
              </div>}
            </div>
          </aside>
        </div>}
      </div>
    </BrandStore.Provider>
  );
}

function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart } = useBrandStore();
  return (
    <article className="product-card" style={{ "--card-index": index, "--card-delay": Math.min(index, 8) * 45 + "ms" } as CSSProperties}>
      <div className="product-card__image">
        <span className="product-card__serial">XGS / {String(index + 1).padStart(2, "0")}</span>
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="product-card__float"><ArrowUpRight /></span>
      </div>
      <div className="product-card__meta"><span>Preço de referência</span><span>MT</span></div>
      <h3>{product.title}</h3>
      <div className="product-card__bottom"><strong>{product.price}</strong><button className="add-button" onClick={() => addToCart(product)} aria-label={"Adicionar " + product.title + " ao carrinho"}><Plus /></button></div>
      <span className="product-card__note">Stock e prazo confirmados no orçamento</span>
    </article>
  );
}

const categories = [
  { label: "PCs gamer", href: "/d/pcs-gaming", icon: Monitor, keyword: "pc" },
  { label: "Componentes", href: "/d/componentes", icon: Cpu, keyword: "componentes" },
  { label: "Periféricos", href: "/d/perifericos", icon: Headphones, keyword: "perifericos" },
];

const vendorLinks = [
  { name: "EVETECH", href: "https://www.evetech.co.za/" },
  { name: "WOOTWARE", href: "https://www.wootware.co.za/" },
  { name: "FIRSTSHOP", href: "https://www.firstshop.co.za/" },
  { name: "TAKEALOT", href: "https://www.takealot.com/" },
];

function filterForPage(products: Product[], page: StorePage, search: string) {
  const query = search.trim().toLocaleLowerCase();
  let selected = products;
  if (page === "pcs") selected = products.filter((product) => /desktop|gaming pc|pre.?built|gaming case|tower/i.test(product.title));
  if (page === "components") selected = products.filter((product) => /processor|cpu|gpu|graphics|motherboard|memory|ram|ssd|power supply|cooler|fan/i.test(product.title));
  if (page === "peripherals") selected = products.filter((product) => /mouse|keyboard|headset|headphone|monitor|controller|webcam|speaker|chair/i.test(product.title));
  if (page === "deals") selected = products.slice(0, 18);
  if (page === "home") selected = products.slice(0, 6);
  if (query) selected = selected.filter((product) => (product.title + " " + product.price).toLocaleLowerCase().includes(query));
  return selected;
}

function catalogTitle(page: StorePage) {
  if (page === "pcs") return { eyebrow: "Zona de jogo", title: "Máquinas com outro fôlego.", intro: "PCs gamer, componentes e caminhos para construir um setup à tua medida." };
  if (page === "components") return { eyebrow: "Cada peça conta", title: "O núcleo do teu setup.", intro: "Processadores, gráficas, memória, armazenamento, caixas e arrefecimento." };
  if (page === "peripherals") return { eyebrow: "Precisão na ponta dos dedos", title: "O teu comando sobre o jogo.", intro: "Teclados, ratos, headsets, monitores e acessórios para afinar cada movimento." };
  if (page === "deals") return { eyebrow: "Radar XGS", title: "Destaques em rotação.", intro: "Uma selecção viva de equipamento gamer. Consulta a equipa para stock, prazo e valor final." };
  return { eyebrow: "Inventário XGS", title: "Encontra a peça certa.", intro: "Percorre o catálogo, compara componentes e pede uma cotação confirmada pela equipa." };
}

export function StorefrontPage({ page }: { page: StorePage }) {
  if (page === "home") return <HomePage />;
  if (page === "builder") return <BuilderPage />;
  if (page === "brands") return <BrandsPage />;
  return <CatalogPage page={page} />;
}

function HomePage() {
  const { products } = useBrandStore();
  const featured = products.slice(0, 6);
  return (
    <>
      <section className="hero-wrap">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="status-led" /> EQUIPA A MÁQUINA. DOMINA O JOGO.</span>
          <h1>O próximo<br /><em>nível</em> é teu.</h1>
          <p>Do primeiro componente ao PC completo: montamos a rota entre o que imaginas e o setup que mereces.</p>
          <div className="hero-actions"><a className="button button--primary" href="/monte-o-seu-pc">Construir o meu PC <ArrowRight /></a><a className="text-link" href="/loja">Explorar peças <ArrowUpRight /></a></div>
          <div className="hero-proof"><div><ShieldCheck /><span><strong>Peças originais</strong><small>Fontes de confiança</small></span></div><div><Truck /><span><strong>Procurement RSA</strong><small>Rotas para Moçambique</small></span></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-visual__halo" />
          <div className="hero-visual__number">X<span>GS</span></div>
          <PcStage selectedParts={9} label="PC gamer Xerecrazy em 3D" />
          <div className="hero-visual__chip hero-visual__chip--top"><span>01 / 09</span> BUILD ACTIVE</div>
          <div className="hero-visual__chip hero-visual__chip--bottom"><span className="status-led" /> 360° · REAL TIME · THREE.JS</div>
          <span className="hero-visual__drag"><RotateCcw /> Arrasta para rodar</span>
        </div>
        <a className="hero-scroll" href="#inventario"><span>Desce para a acção</span><ArrowDown /></a>
      </section>

      <section className="route-strip" aria-label="Rotas de fornecimento">
        <span>PEÇAS A CAMINHO DE MOÇAMBIQUE VIA</span>
        <div>{vendorLinks.map((vendor) => <a href={vendor.href} key={vendor.name} target="_blank" rel="noreferrer">{vendor.name}<ArrowUpRight /></a>)}</div>
      </section>

      <section className="section-block" id="inventario">
        <div className="section-heading">
          <div><span className="eyebrow">Não é só equipamento. É vantagem.</span><h2>Arma o teu <em>arsenal.</em></h2></div>
          <a className="text-link" href="/loja">Ver catálogo completo <ArrowRight /></a>
        </div>
        <div className="category-deck">{categories.map(({ label, href, icon: Icon }, index) => <a className={"category-plinth category-plinth--" + (index + 1)} href={href} key={label}>
          <span className="category-plinth__index">0{index + 1}</span><Icon /><strong>{label}</strong><span>Entra na categoria <ArrowUpRight /></span>
        </a>)}</div>
      </section>

      <section className="section-block section-block--products">
        <div className="section-heading">
          <div><span className="eyebrow">Escolha da semana · Xerecrazy</span><h2>Peças que puxam <em>pelo limite.</em></h2></div>
          <a className="text-link" href="/deals">Ver destaques <ArrowRight /></a>
        </div>
        <div className="product-grid">{featured.map((product, index) => <ProductCard key={product.href} product={product} index={index} />)}</div>
      </section>

      <section className="build-callout">
        <div className="build-callout__copy"><span className="eyebrow">XGS 3D CONFIGURATOR / LIVE</span><h2>Peça a peça.<br /><em>À tua maneira.</em></h2><p>Escolhe os componentes e vê a estação gamer ganhar forma em tempo real. A equipa confirma compatibilidade e disponibilidade antes de fechar.</p><a className="button button--light" href="/monte-o-seu-pc">Abrir montador 3D <ArrowRight /></a></div>
        <div className="build-callout__stage"><PcStage selectedParts={5} label="PC gamer a ser montado em 3D" /><span className="build-callout__orbit-label">MONTAGEM INTERACTIVA / 360°</span></div>
      </section>

      <section className="closing-banner"><div><span className="eyebrow">A equipa está online</span><h2>Já tens uma build<br />na cabeça?</h2></div><a className="button button--primary" href="https://wa.me/message/QMMQMA3DGMSIF1" target="_blank" rel="noreferrer">Diz-nos o que precisas <ArrowUpRight /></a></section>
    </>
  );
}

function CatalogPage({ page }: { page: StorePage }) {
  const { products } = useBrandStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tudo");
  const details = catalogTitle(page);
  const visible = useMemo(() => filterForPage(products, page, search).filter((product) => {
    if (category === "Tudo") return true;
    const title = product.title.toLocaleLowerCase();
    if (category === "Gráficas") return /gpu|graphics|rtx|radeon|geforce|arc /i.test(title);
    if (category === "Processadores") return /processor|cpu|ryzen|intel core/i.test(title);
    if (category === "Caixas") return /case|tower|chassis/i.test(title);
    if (category === "Armazenamento") return /ssd|storage|nvme/i.test(title);
    if (category === "Rato & teclado") return /mouse|keyboard/i.test(title);
    return /headset|headphone/i.test(title);
  }), [products, page, search, category]);
  const filters = page === "components" ? ["Tudo", "Gráficas", "Processadores", "Caixas", "Armazenamento"] : page === "peripherals" ? ["Tudo", "Rato & teclado", "Headsets"] : ["Tudo", "Gráficas", "Processadores", "Caixas"];
  const title = page === "catalog" ? catalogTitle(page) : details;
  return (
    <section className="catalog-page">
      <header className="catalog-hero">
        <div><span className="eyebrow">{title.eyebrow}</span><h1>{title.title.split(" ").slice(0, -1).join(" ")} <em>{title.title.split(" ").slice(-1)}</em></h1><p>{title.intro}</p></div>
        <div className="catalog-orbit"><div className="catalog-orbit__core"><Search /></div><span className="catalog-orbit__ring catalog-orbit__ring--one" /><span className="catalog-orbit__ring catalog-orbit__ring--two" /><span className="catalog-orbit__count">{visible.length}<small>itens</small></span></div>
      </header>
      <div className="catalog-controls">
        <label className="catalog-search"><Search /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Procura nome, família ou peça…" aria-label="Pesquisar produtos" /><kbd>↵</kbd></label>
        <span className="catalog-controls__count">{visible.length} resultados</span>
      </div>
      <div className="catalog-filter-row" aria-label="Filtrar produtos">
        {filters.map((filter) => <button key={filter} className={category === filter ? "filter-chip is-selected" : "filter-chip"} onClick={() => setCategory(filter)}>{category === filter && <Check />}{filter}</button>)}
      </div>
      {visible.length ? <div className="product-grid product-grid--catalog">{visible.map((product, index) => <ProductCard key={product.href} product={product} index={index} />)}</div> :
        <div className="empty-results"><Search /><h2>Nenhum componente nesta frequência.</h2><p>Experimenta outra pesquisa ou fala com a equipa para pedir uma peça específica.</p><a className="button button--primary" href={WHATSAPP + "?text=Ol%C3%A1%20Xerecrazy%2C%20procuro%20uma%20pe%C3%A7a."} target="_blank" rel="noreferrer">Pedir uma peça <ArrowUpRight /></a></div>}
      <p className="catalog-footnote">Os valores são indicativos e apresentados em meticais. Stock, disponibilidade, prazo e preço final são confirmados pela equipa.</p>
    </section>
  );
}

function BuilderPage() {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState<Array<string | null>>(() => Array.from({ length: builderSteps.length }, () => null));
  const { quote, quoteError, quotePending, requestQuote } = useBrandStore();
  const selectedCount = chosen.filter(Boolean).length;
  const current = builderSteps[step]!;
  const selectedPart = chosen[step] === "auto" ? "auto" : current.parts.find((part) => part.id === chosen[step]);
  const buildPayload = chosen.flatMap((id, index) => id ? [{ step: index, id }] : []);
  const chosenTotal = chosen.reduce((sum, id, index) => {
    if (!id || id === "auto") return sum;
    return sum + (builderSteps[index]?.parts.find((part) => part.id === id)?.price ?? 0);
  }, 0);
  const choose = (id: string) => setChosen((previous) => previous.map((value, index) => index === step ? id : value));
  return (
    <section className="builder-page">
      <header className="builder-intro"><div><span className="eyebrow"><span className="status-led" /> PC BUILDER / REAL-TIME</span><h1>Constrói a tua<br /><em>máquina.</em></h1><p>Nove decisões. Uma estação desenhada por ti. Vê cada componente encaixar no modelo 3D enquanto escolhes.</p></div><div className="builder-intro__badge"><Cpu /><span>COMPATIBILIDADE<br /><strong>VALIDADA PELA EQUIPA</strong></span></div></header>
      <div className="builder-workbench">
        <div className="builder-visual"><PcStage selectedParts={selectedCount} label="Montagem do PC Xerecrazy ao vivo" /><div className="builder-visual__hud"><span>ASSEMBLY / LIVE</span><span>{String(selectedCount).padStart(2, "0")} PARTS LINKED</span></div></div>
        <div className="builder-panel">
          <div className="builder-step-track">{builderSteps.map((item, index) => <button key={item.name} onClick={() => setStep(index)} className={step === index ? "step-node is-current" : chosen[index] ? "step-node is-done" : "step-node"} aria-label={"Etapa " + (index + 1) + ": " + item.name}><span>{chosen[index] ? <Check /> : String(index + 1).padStart(2, "0")}</span><small>{item.name}</small></button>)}</div>
          <div className="builder-pick-head"><div><span className="eyebrow">MÓDULO {String(step + 1).padStart(2, "0")} / {String(builderSteps.length).padStart(2, "0")}</span><h2>{current.name}</h2><p>{current.description}</p></div><div className="builder-pick-arrows"><button className="icon-button" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} aria-label="Etapa anterior"><ChevronLeft /></button><button className="icon-button" onClick={() => setStep(Math.min(builderSteps.length - 1, step + 1))} disabled={step === builderSteps.length - 1} aria-label="Próxima etapa"><ChevronRight /></button></div></div>
          <div className="builder-options">
            {current.parts.slice(0, 8).map((part, index) => {
              const active = chosen[step] === part.id;
              const linked = productsByTitle(part.title);
              return <button className={active ? "builder-option is-chosen" : "builder-option"} key={part.id} onClick={() => choose(part.id)}>
                <span className="builder-option__visual">{linked?.image ? <img src={linked.image} alt="" loading="lazy" /> : <Cpu />}</span>
                <span className="builder-option__copy"><strong>{part.title}</strong><small>Disponibilidade e prazo a confirmar</small></span>
                <span className="builder-option__price">{formatMT(part.price)}{active && <Check />}</span>
              </button>;
            })}
            <button className={chosen[step] === "auto" ? "builder-option builder-option--assist is-chosen" : "builder-option builder-option--assist"} onClick={() => choose("auto")}><Sparkles /><span className="builder-option__copy"><strong>Deixa a Xerecrazy escolher</strong><small>A equipa sugere uma peça compatível com o teu plano.</small></span><span className="builder-option__price">Sob consulta {chosen[step] === "auto" && <Check />}</span></button>
          </div>
          <div className="builder-total"><div><span>Estimativa das peças escolhidas</span><strong>{formatMT(chosenTotal)}</strong></div><span>{selectedCount} / {builderSteps.length} decisões</span></div>
          <div className="builder-actions"><button className="button button--ghost" onClick={() => { setChosen(Array.from({ length: builderSteps.length }, () => null)); setStep(0); }}><RotateCcw /> Reiniciar</button><button className="button button--primary" onClick={() => requestQuote(buildPayload)} disabled={!selectedCount || quotePending}>{quotePending ? "A validar…" : "Pedir cotação" } <ArrowRight /></button></div>
          {quoteError && <p className="form-message form-message--error" role="alert">{quoteError}</p>}
          {quote && <div className="quote-result quote-result--builder" aria-live="polite"><div><span>Subtotal indicativo</span><strong>{quote.formattedSubtotal}</strong></div><p>Confirma a compatibilidade e os prazos antes da compra.</p><a className="button button--whatsapp" href={quote.whatsappUrl} target="_blank" rel="noreferrer">Continuar no WhatsApp <ArrowUpRight /></a></div>}
          <div className="builder-note"><ShieldCheck /><span>O montador valida os itens do catálogo no servidor. A compatibilidade física é confirmada pela equipa antes do orçamento final.</span></div>
        </div>
      </div>
    </section>
  );
}

function productsByTitle(title: string) {
  return importedProducts.find((product) => product.title === title);
}

function BrandsPage() {
  const { products } = useBrandStore();
  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((product) => {
      const brand = product.title.split(/\s+/)[0]?.replace(/[^\p{L}\p{N}-]/gu, "") ?? "Gaming";
      counts.set(brand, (counts.get(brand) ?? 0) + 1);
    });
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 24);
  }, [products]);
  return <section className="brands-page">
    <header className="brands-hero"><span className="eyebrow">Parceiros do teu próximo setup</span><h1>Tecnologia com<br /><em>nome e sobrenome.</em></h1><p>Procura produtos de marcas reconhecidas no inventário Xerecrazy. A origem, disponibilidade e prazo são confirmados no orçamento.</p></header>
    <div className="brand-orbit-grid">{brands.map(([brand, count], index) => <a href="/loja" className="brand-orbit-card" key={brand} style={{ "--brand-index": index, "--brand-delay": Math.min(index, 12) * 34 + "ms" } as CSSProperties}><span className="brand-orbit-card__ring" /><span className="brand-orbit-card__initial">{brand.slice(0, 2).toLocaleUpperCase()}</span><strong>{brand}</strong><small>{count} {count === 1 ? "produto" : "produtos"} no catálogo</small><ArrowUpRight /></a>)}</div>
    <p className="catalog-footnote">As marcas apresentadas foram identificadas nos produtos actualmente listados. A disponibilidade de cada modelo pode variar.</p>
  </section>;
}
