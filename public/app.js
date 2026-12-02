const state = {
  data: null,
  meta: null,
  route: "dashboard",
  filter: "all",
  catalogAccount: "all",
  catalogSearch: "",
  catalogMlStatus: "all",
  catalogStock: "all",
  catalogSales: "all",
  catalogNoSaleDays: 30,
  adsAccount: "all",
  adsOfficialStore: "all",
  adsProduct: "",
  adsBrand: "",
  adsSku: "",
  adsCode: "",
  adsStatus: "all",
  adsListingType: "all",
  adsCatalog: "all",
  adsFlex: "all",
  adsPickup: "all",
  adsAvailability: "all",
  adsProfit: "all",
  adsSelectedIds: new Set(),
  stockPeriod: "today",
  stockCustomDate: "",
  stockCustomEndDate: "",
  dashboardStockPage: 1,
  dashboardCatalogPage: 1,
  dashboardShipmentPage: 1,
  dashboardSalesPage: 1,
  dashboardTopSkuPage: 1,
  dashboardShipmentAccount: "all",
  dashboardSalesAccount: "all",
  alertType: "all",
  alertPeriod: "today",
  alertCustomDate: "",
  catalogPage: 1,
  adsPage: 1,
  copyPage: 1,
  copyPageSize: Number(localStorage.getItem("competidor-copy-page-size") || 20),
  copySearch: "",
  copySku: "",
  copyCatalog: "all",
  cloneSelectedIds: new Set(),
  cloneTargetIds: new Set(),
  cloneStores: {},
  cloneStoreSelections: {},
  alertsPage: 1,
  scanPage: 1,
  competitorsPage: 1,
  theme: localStorage.getItem("competidor-theme") || "dark",
  currentUser: null,
  catalogLoaded: false,
  catalogLoading: null,
  statistics: null,
  statisticsLoading: false,
  statisticsAttempted: false,
  statisticsError: "",
  statisticsProgress: "",
  statisticsJobId: "",
  statisticsRequestToken: 0,
  statisticsPage: 1,
  statisticsPageSize: 50,
  analytics: null,
  analyticsLoading: false,
  analyticsError: "",
  analyticsProgress: "",
  analyticsJobId: "",
  analyticsRequestToken: 0,
  customers: null,
  customersLoading: false,
  customersError: "",
  customersSyncing: false,
  customersSyncProgress: "",
  customersPage: 1,
  salesReport: null,
  salesReportLoading: false,
  salesReportError: "",
  salesReportProgress: "",
  salesReportJobId: "",
  salesReportPage: 1,
  salesReportPageSize: 50,
  brandSalesReport: null,
  brandSalesReportLoading: false,
  brandSalesReportError: "",
  brandSalesReportProgress: "",
  brandSalesReportJobId: "",
  brandSalesReportPage: 1,
  brandSalesReportPageSize: 50,
  purchaseAnalysis: null,
  purchaseLoading: false,
  purchaseError: "",
  purchaseProgress: "",
  purchaseJobId: "",
  purchasePage: 1,
  purchasePageSize: 50,
  purchaseSearch: "",
  purchaseAbc: "all",
  purchaseXyz: "all",
  purchaseDecision: "all",
  purchaseOpportunities: null,
  purchaseOpportunityLoading: false,
  purchaseOpportunityError: "",
  purchaseOpportunityProgress: "",
  purchaseOpportunityJobId: "",
  purchaseOpportunitySearch: "",
  purchaseOpportunityLevel: "all",
  purchaseOpportunitySort: "score",
  spreadsheetPreview: null,
  spreadsheetProgress: null,
  shippingCostsLoading: false,
  saleFeesLoading: false,
  identifiersLoading: false,
  pricesLoading: false,
  bulkPriceProgress: null,
  kitInventoryOpen: false,
  costsSearch: "",
  costsStatus: "all",
  costsRegistration: "all",
  costsPage: 1,
  costsPageSize: 50,
  reportsSection: "",
  priceChanges: null,
  priceChangesLoading: false,
  priceChangesError: "",
  priceChangesGroup: "day",
  priceChangesPage: 1,
  priceChangesDefaulted: false,
  accessProfiles: null,
  accessCatalog: null,
  accessProfilesLoading: false,
  equalizationType: "",
  equalizationReady: false,
  equalizationAccount: "all",
  equalizationStatus: "all",
  equalizationModality: "all",
  equalizationSearch: "",
  equalizationPage: 1,
  equalizationPageSize: 20,
  openDescriptions: new Set(),
  itemDescriptions: {},
  openPictures: new Set(),
  itemPictures: {},
  cloneSourceCache: {},
  cloneSourceRequestToken: 0,
  cloneSourceLoading: false,
  kitSource: "",
  kitTarget: "",
  kitSearch: "",
  kitComponents: [],
  kitPreview: null,
  kitPictures: [],
  kitDragIndex: null,
  kitLoading: false,
  kitPendingFields: [],
  productDraft: null,
  productUploadedPictures: [],
  productImportLoading: false,
  productImportRequestToken: 0,
  productPublishing: false,
  returnsData: null,
  returnsLoading: false,
  returnsError: "",
  returnsSyncProgress: null,
  returnsPage: 1,
  returnsPageSize: 20,
  returnsFilters: {
    account: "all",
    period: "90",
    dateFrom: "",
    dateTo: "",
    status: "all",
    defect: "all",
    cost: "all",
    sku: "",
    query: "",
    sort: "date_desc",
  },
};

const PAGE_SIZE = 100;
const renderTimers = {};
const manualActions = new Map();
let manualActionSequence = 0;
window.setInterval(updateScheduleCountdowns, 1000);

document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches(".sale-thumb")) return;
  const fallback = document.createElement("span");
  fallback.className = "sale-thumb sale-thumb-empty";
  fallback.setAttribute("aria-label", "Imagem indisponível");
  image.replaceWith(fallback);
}, true);

const pageTitles = {
  dashboard: ["Painel unificado", "Dashboard"],
  analitico: ["Inteligência comercial", "Analítico"],
  clientes: ["Histórico transacional", "Clientes"],
  estatisticas: ["Vendas oficiais", "Estatísticas por SKU"],
  custos: ["Rentabilidade", "Custos por SKU"],
  metas: ["Planejamento comercial", "Metas de Venda"],
  compras: ["Inteligência de abastecimento", "Compras"],
  relatorios: ["Vendas e equalização", "Relatórios"],
  contas: ["OAuth oficial", "Contas Mercado Livre"],
  catalogo: ["Catálogo Mercado Livre", "Disputa de catálogo"],
  anuncios: ["Gestão operacional", "Anúncios"],
  anunciar: ["Cadastro inteligente", "Anunciar Produtos"],
  copiar: ["Multiplicar anúncios", "Copiar anúncios específicos"],
  kits: ["Composição de produtos", "Anunciar Kits"],
  codigos: ["Controle interno", "Códigos EAN"],
  concorrentes: ["Monitoramento", "Concorrentes"],
  scan: ["Scan", "Acompanhar preços"],
  devolucoes: ["Pós-venda oficial", "Central de Devoluções"],
  alertas: ["Alertas oficiais", "Canais e prioridades"],
  usuarios: ["SaaS e equipe", "Usuários"],
};

const labels = {
  winning: "Ganhando",
  losing: "Perdendo",
  sharing: "Compartilhando",
  paused: "Pausado",
  internal: "Entre suas contas",
};

const colors = {
  winning: "#0f9f6e",
  losing: "#dc2626",
  sharing: "#d97706",
  paused: "#64748b",
};

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  const icon = document.querySelector("#theme-icon");
  if (icon) icon.innerHTML = state.theme === "dark" ? moonIcon() : sunIcon();
}

function moonIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.6 8.6 0 0 1 8.6 3.8 9 9 0 1 0 20.2 15.4Z"/></svg>`;
}

function sunIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM11 1h2v4h-2V1Zm0 18h2v4h-2v-4ZM1 11h4v2H1v-2Zm18 0h4v2h-4v-2ZM4.2 2.8 7 5.6 5.6 7 2.8 4.2l1.4-1.4Zm14.2 14.2 2.8 2.8-1.4 1.4-2.8-2.8 1.4-1.4Zm2.8-12.8L18.4 7 17 5.6l2.8-2.8 1.4 1.4ZM7 18.4l-2.8 2.8-1.4-1.4L5.6 17 7 18.4Z"/></svg>`;
}

function calculatorIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4" y="2.5" width="16" height="19" rx="2"></rect>
    <rect x="7" y="5.5" width="10" height="3.5" rx="0.5"></rect>
    <path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"></path>
  </svg>`;
}

function pencilIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4l11-11-4-4L4 16v4Zm12.5-16.5 4 4 1-1a1.4 1.4 0 0 0 0-2l-2-2a1.4 1.4 0 0 0-2 0l-1 1Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /></svg>`;
}

function copyIcon() {
  return `<svg class="copy-affordance" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"></rect><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3"></path></svg>`;
}

function manualActionLabel(path) {
  const labelsByPath = {
    "/api/statistics/query": "Gerando estatísticas",
    "/api/reports/export": "Gerando relatório",
    "/api/clone/preview": "Preparando cópia do anúncio",
    "/api/clone/execute": "Copiando anúncio",
    "/api/clone/execute-batch": "Copiando anúncios",
    "/api/meli/items/bulk-price": "Atualizando preços em lote",
    "/api/meli/items/bulk-availability": "Atualizando disponibilidade em lote",
    "/api/meli/item/update": "Atualizando anúncio",
    "/api/spreadsheet/template": "Gerando planilha",
    "/api/spreadsheet/import": "Validando planilha",
    "/api/spreadsheet/apply": "Aplicando planilha",
    "/api/costs/save": "Salvando custo",
  };
  return labelsByPath[path] || "Processando ação";
}

function shouldTrackManualRequest(path, options = {}) {
  if (options.manualProgress === false) return false;
  if (options.manualProgress === true) return true;
  if (String(options.method || "GET").toUpperCase() !== "POST") return false;
  return ![
    "/api/auth/login", "/api/auth/logout", "/api/auth/setup-master",
    "/api/notifications/meli", "/api/meli/prices/refresh",
    "/api/meli/shipping-costs/refresh", "/api/meli/sale-fees/refresh",
    "/api/meli/identifiers/refresh",
  ].includes(path);
}

function renderManualActions() {
  const root = document.querySelector("#manual-action-center");
  if (!root) return;
  root.innerHTML = [...manualActions.values()].slice(-4).reverse().map((action) => {
    const progress = Number.isFinite(action.progress) ? Math.max(0, Math.min(100, action.progress)) : null;
    const queued = action.status === "running" && action.queued;
    const tone = action.status === "success" ? "success" : action.status === "error" ? "error" : queued ? "queued" : "running";
    const status = action.status === "success" ? "Concluído"
      : action.status === "error" ? "Falhou" : queued ? "Na fila"
        : progress === null ? "Em andamento" : `${Math.round(progress)}%`;
    const counts = action.total ? `${Number(action.completed || 0).toLocaleString("pt-BR")} de ${Number(action.total).toLocaleString("pt-BR")}` : "";
    const elapsed = action.status === "running" && action.startedAt ? formatElapsed(Date.now() - action.startedAt) : "";
    const meta = [counts, elapsed].filter(Boolean).join(" · ");
    return `<article class="manual-action ${tone}">
      <div class="manual-action-head"><strong>${escapeText(action.label)}</strong><span>${status}</span></div>
      <div class="manual-action-track ${progress === null || queued ? "indeterminate" : ""}"><span style="width:${progress === null || queued ? 35 : progress}%"></span></div>
      <small>${escapeText(action.message || "Processando no servidor...")}</small>
      ${meta ? `<small class="manual-action-meta">${escapeText(meta)}</small>` : ""}
    </article>`;
  }).join("");
}

// "Pedido X · Carrinho Y". Mercado Livre's sales screen shows the cart
// (pack) number for carts, so both are shown to find the same sale here.
function orderLabel(row) {
  const order = String(row?.order_id || "-");
  const pack = String(row?.pack_id || "");
  return pack && pack !== order ? `Pedido ${order} · Carrinho ${pack}` : `Pedido ${order}`;
}

// Real pixel size of an image file, read by the browser (same check used
// when editing photos in Anúncios).
function imageDimensions(dataUrl, name = "imagem") {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => reject(new Error(`${name}: imagem inválida.`));
    image.src = dataUrl;
  });
}

function formatElapsed(ms) {
  const seconds = Math.max(0, Math.round(ms / 1000));
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}min ${String(seconds % 60).padStart(2, "0")}s`;
}

// Keeps the elapsed time ticking while any action is still running.
window.setInterval(() => {
  if ([...manualActions.values()].some((action) => action.status === "running")) renderManualActions();
}, 1000);

function beginManualAction(label, message = "Enviando solicitação ao servidor...") {
  const id = `manual-${Date.now()}-${++manualActionSequence}`;
  manualActions.set(id, { id, label, message, progress: null, status: "running", startedAt: Date.now() });
  renderManualActions();
  return id;
}

function updateManualAction(id, values = {}) {
  if (!id || !manualActions.has(id)) return;
  manualActions.set(id, { ...manualActions.get(id), ...values });
  renderManualActions();
}

function finishManualAction(id, status, message) {
  if (!id || !manualActions.has(id)) return;
  updateManualAction(id, {
    status,
    message,
    progress: status === "success" ? 100 : manualActions.get(id).progress,
  });
  window.setTimeout(() => {
    manualActions.delete(id);
    renderManualActions();
  }, status === "success" ? 5000 : 9000);
}

function waitFor502Retry(message) {
  const stack = document.querySelector("#toast-stack");
  if (!stack) return Promise.resolve(false);
  return new Promise((resolve) => {
    const toast = document.createElement("div");
    toast.className = "toast error retry-toast";
    toast.innerHTML = `
      <strong>Servidor temporariamente indisponível (502)</strong>
      <span>${escapeText(message || "A requisição não chegou a uma resposta válida.")}</span>
      <div class="toast-actions">
        <button class="primary" type="button" data-retry>Tentar novamente</button>
        <button class="ghost" type="button" data-cancel>Cancelar</button>
      </div>`;
    const finish = (retry) => {
      toast.classList.remove("visible");
      window.setTimeout(() => toast.remove(), 220);
      resolve(retry);
    };
    toast.querySelector("[data-retry]").addEventListener("click", () => finish(true), { once: true });
    toast.querySelector("[data-cancel]").addEventListener("click", () => finish(false), { once: true });
    stack.appendChild(toast);
    window.setTimeout(() => toast.classList.add("visible"), 20);
  });
}

async function api(path, options = {}) {
  const actionId = shouldTrackManualRequest(path, options)
    ? beginManualAction(options.progressLabel || manualActionLabel(path)) : "";
  const fetchOptions = { ...options };
  delete fetchOptions.manualProgress;
  delete fetchOptions.progressLabel;
  delete fetchOptions.timeoutMs;
  delete fetchOptions.retryPrompt;
  const method = String(fetchOptions.method || "GET").toUpperCase();
  const requestHeaders = { "Content-Type": "application/json", ...(fetchOptions.headers || {}) };
  if (method !== "GET" && method !== "HEAD") {
    requestHeaders["X-Idempotency-Key"] = requestHeaders["X-Idempotency-Key"]
      || (window.crypto?.randomUUID?.() || `retry-${Date.now()}-${Math.random().toString(16).slice(2)}`);
  }
  fetchOptions.headers = requestHeaders;
  try {
    while (true) {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), options.timeoutMs || 120000);
      const abort = () => controller.abort();
      fetchOptions.signal?.addEventListener('abort', abort, {once:true});
      if (fetchOptions.signal?.aborted) controller.abort();
      let response, payload;
      try {
      response = await fetch(path, {
        credentials: "same-origin",
        ...fetchOptions,
        signal: controller.signal,
      });
      payload = await response.json();
      } catch (error) {
        if (controller.signal.aborted) throw new Error(['GET','HEAD'].includes(method)
          ? 'A consulta ao servidor não respondeu no prazo. Tente carregar os dados novamente.'
          : 'O servidor não respondeu no prazo. O resultado da solicitação é incerto; confira o resultado antes de repetir uma alteração ou publicação.');
        if (response && !response.ok) payload = {};
        else throw error;
      } finally {
        window.clearTimeout(timeout);
        fetchOptions.signal?.removeEventListener('abort', abort);
      }
      if (!response.ok) {
        if (response.status === 401 && !["/api/auth/me", "/api/auth/login", "/api/auth/setup-master"].includes(path)) {
          showLogin();
        }
        const error = new Error(payload.error || payload.message || `Erro ${response.status}`);
        Object.assign(error, payload, { status: response.status });
        if (response.status === 502 && options.retryPrompt !== false) {
          updateManualAction(actionId, {
            status: "error",
            message: "Erro 502. Aguardando sua confirmação para repetir a mesma requisição.",
          });
          if (await waitFor502Retry(error.message)) {
            updateManualAction(actionId, {
              status: "running",
              message: "Tentando novamente a mesma requisição...",
              progress: null,
            });
            continue;
          }
        }
        throw error;
      }
      if (actionId && payload?.job_id) {
        payload._manualActionId = actionId;
        updateManualAction(actionId, { message: payload.message || "Ação adicionada à fila do servidor." });
      } else if (actionId) {
        finishManualAction(actionId, "success", payload.message || "Ação concluída com sucesso.");
      }
      return payload;
    }
  } catch (error) {
    if (actionId) finishManualAction(actionId, "error", error.message || "Não foi possível concluir a ação.");
    throw error;
  }
}

async function followPendingPublication(result, repeat, onProgress, isPending) {
  for (let attempt = 0; attempt < 3 && isPending(result); attempt++) {
    onProgress("Aguardando confirmação do anúncio já enviado...");
    await new Promise(resolve => window.setTimeout(resolve, 5000));
    try { result = await repeat(); }
    catch (_) { break; } // Keep the known pending result, never replace it with failure.
  }
  return result;
}

// Reports are followed while the server keeps reporting progress (up to 1 h);
// only a report silent for REPORT_STALL_LIMIT_MS is given up on.
async function pollReportJob(url, deadline) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const remaining = deadline - Date.now();
    if (remaining <= 0) throw new Error("O relatório passou de 1 hora e continua no servidor. Tente consultar novamente daqui a pouco para acompanhar o mesmo processamento.");
    try {
      const job = await api(url, { manualProgress: false, retryPrompt: false, timeoutMs: Math.min(20000, remaining) });
      // Silence is measured here, from the last change this screen saw.
      const signature = `${job?.status}|${job?.progress}|${job?.message}|${job?.updated_epoch || ""}`;
      const seen = REPORT_LAST_CHANGE.get(url);
      if (!seen || seen.signature !== signature) REPORT_LAST_CHANGE.set(url, { signature, at: Date.now() });
      const silentFor = Date.now() - REPORT_LAST_CHANGE.get(url).at;
      if (job?.status !== "processing" && job?.status !== "queued") REPORT_LAST_CHANGE.delete(url);
      if (job?.status === "processing" && silentFor > REPORT_STALL_LIMIT_MS) {
        throw Object.assign(new Error(`O servidor não informa progresso do relatório há ${Math.round(silentFor / 60000)} minutos (última etapa: ${job.message || "sem detalhe"}).`), { status: 400 });
      }
      return job;
    } catch (error) {
      if ([400, 401, 403, 404].includes(error.status) || attempt === 2) throw error;
      await new Promise(resolve => window.setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }
}
const REPORT_STALL_LIMIT_MS = 10 * 60 * 1000;
const REPORT_LAST_CHANGE = new Map();

// A job that keeps reporting progress is followed until it ends (up to the
// hard cap); only a job silent for ASYNC_STALL_LIMIT_MS is given up on.
const ASYNC_STALL_LIMIT_MS = 10 * 60 * 1000;
async function waitForAsyncOperation(initial, onProgress, timeoutMs = 60 * 60 * 1000) {
  if (!initial?.job_id) return initial;
  const actionId = initial._manualActionId || "";
  const startedAt = Date.now();
  const pollUrl = initial.poll_url || `/api/async/jobs/${initial.job_id}`;
  let pollErrors = 0;
  try {
  while (Date.now() - startedAt < timeoutMs) {
    if (typeof onProgress === "function") onProgress(initial.message || "Processando no servidor...", initial);
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    let job;
    try {
      job = await api(pollUrl, {manualProgress:false, retryPrompt:false, timeoutMs:Math.max(1, Math.min(20000, timeoutMs - (Date.now()-startedAt)))});
      pollErrors = 0;
    } catch (error) {
      if ([401,403,404].includes(error.status) || ++pollErrors >= 3) {
        throw new Error(`Não foi possível acompanhar a operação ${initial.job_id}. O resultado ainda não foi confirmado. Confira antes de repetir. ${error.message}`);
      }
      updateManualAction(actionId, {message:'Conexão interrompida. Consultando novamente o estado da mesma operação…'});
      continue;
    }
    if (typeof onProgress === "function") onProgress(job.message || "Processando no servidor...", job);
    const progress = Number(job.progress ?? job.percent);
    const stalled = job.status === "running" && Number(job.seconds_since_progress) >= 20;
    updateManualAction(actionId, {
      message: (job.message || "Processando no servidor...")
        + (stalled ? ` · última atualização há ${formatElapsed(job.seconds_since_progress * 1000)}` : ""),
      progress: Number.isFinite(progress) ? progress : null,
      queued: job.status === "queued",
      completed: job.completed,
      total: job.total,
    });
    initial = {...initial, ...job};
    if (job.status === "completed") {
      const timing = Number.isFinite(Number(job.run_seconds))
        ? ` Fila ${formatElapsed(Number(job.queued_seconds || 0) * 1000)} · execução ${formatElapsed(Number(job.run_seconds) * 1000)}.` : "";
      finishManualAction(actionId, "success", (job.message || "Ação concluída com sucesso.") + timing);
      return job.result || {};
    }
    if (job.status === "error") {
      const message = job.message || "O processamento em segundo plano não foi concluído.";
      const error = new Error(message);
      Object.assign(error, job);
      throw error;
    }
    if (job.status === "running" && Number(job.seconds_since_progress) * 1000 >= ASYNC_STALL_LIMIT_MS) {
      throw new Error(`O servidor não informa progresso da operação ${initial.job_id} há ${formatElapsed(job.seconds_since_progress * 1000)} (última etapa: ${job.message || "sem detalhe"}). Ela pode terminar sozinha: confira o resultado antes de repetir a ação.`);
    }
  }
  throw new Error(`A operação ${initial.job_id} excedeu o tempo de acompanhamento desta tela (${Math.round(timeoutMs / 60000)} min) e continua no servidor. Isso não confirma seu cancelamento: confira o resultado antes de repetir a ação.`);
  } catch (error) {
    finishManualAction(actionId, "error", error.message || "O acompanhamento foi interrompido.");
    throw error;
  }
}

async function runManualItemOperation(path, payload, button, progressLabel = "Processando...") {
  const originalLabel = button?.textContent || "";
  const originalTitle = button?.getAttribute("title") || "";
  if (button) {
    button.disabled = true;
    button.textContent = progressLabel;
  }
  try {
    const queued = await api(path, { method: "POST", body: JSON.stringify(payload) });
    return await waitForAsyncOperation(queued, (message) => {
      if (button) button.title = message || progressLabel;
    });
  } finally {
    if (button?.isConnected) {
      button.disabled = false;
      button.textContent = originalLabel;
      if (originalTitle) button.title = originalTitle;
      else button.removeAttribute("title");
    }
  }
}

function mergeCatalogItem(updatedItem) {
  if (!updatedItem?.id || !Array.isArray(state.data?.catalog)) return false;
  let found = false;
  state.data.catalog = state.data.catalog.map((item) => {
    if (String(item.id) !== String(updatedItem.id)) return item;
    found = true;
    return { ...item, ...updatedItem };
  });
  return found;
}

function showToast(message, type = "success") {
  const stack = document.querySelector("#toast-stack");
  if (!stack) return;
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<strong>${type === "error" ? "Ação não concluída" : "Tudo certo"}</strong><span>${escapeText(message)}</span>`;
  stack.appendChild(toast);
  window.setTimeout(() => toast.classList.add("visible"), 20);
  window.setTimeout(() => {
    toast.classList.remove("visible");
    window.setTimeout(() => toast.remove(), 220);
  }, 4200);
}

async function load() {
  const controller = new AbortController();
  const readOptions = {manualProgress:false,retryPrompt:false,timeoutMs:20000,signal:controller.signal};
  let meta, dashboard;
  try { [meta, dashboard] = await Promise.all([api("/api/meta",readOptions), api("/api/dashboard",readOptions)]); }
  catch(error){controller.abort();throw error;}
  let meliConfig;
  try {
    meliConfig = state.meliConfig || {locked:true, issues:[], redirect_uri:meta.meli?.redirect_uri || ''};
    api("/api/meli/config", {manualProgress:false,retryPrompt:false}).then(config=>{state.meliConfig=config;if(state.route==='contas'){renderAccounts();renderMeliConfig();}}).catch(()=>{});
  } catch (error) {
    meliConfig = {
      client_id: "",
      client_secret_set: false,
      redirect_uri: meta.meli?.redirect_uri || "",
      suggested_redirect_uri: meta.meli?.suggested_redirect_uri || `${location.origin}/api/oauth/callback`,
      issues: meta.meli?.oauth_issues || ["Configuração Mercado Livre indisponível nesta instância"],
      locked: true,
      locked_message: error.message || "Apenas o usuário master pode editar as credenciais OAuth.",
    };
  }
  state.meta = meta;
  state.meliConfig = meliConfig;
  state.data = dashboard;
  state.catalogError = '';
  state.itemLogsLoaded = false;
  state.catalogLoaded = Boolean((dashboard.catalog || []).length);
  const apiStatus = document.querySelector("#api-status");
  const redirectUri = document.querySelector("#redirect-uri");
  if (apiStatus) apiStatus.textContent = meta.meli.client_configured ? "OAuth pronto" : "Credenciais pendentes";
  if (redirectUri) redirectUri.textContent = meta.meli.redirect_uri || "Configure MELI_REDIRECT_URI";
  document.querySelector("#api-pill").textContent = meta.meli.client_configured ? "OAuth pronto" : "OAuth pendente";
  document.querySelector("#tenant-pill").textContent = tenantLabel(meta, dashboard);
  renderCurrentUser();
  render();
}

function loadItemLogsInBackground(force = false) {
  if (state.itemLogsLoading || (state.itemLogsLoaded && !force)) return;
  state.itemLogsLoading = api("/api/item-logs", {retryPrompt:false, manualProgress:false, timeoutMs:20000})
    .then(result => {
      state.data.item_logs = result.item_logs || [];
      state.itemLogsLoaded = true;
      if (state.catalogLoaded) render();
    })
    .catch(() => { /* History is auxiliary and must not block the listings. */ })
    .finally(() => { state.itemLogsLoading = null; });
}

async function loadCatalogInBackground(force = false) {
  if (!state.data || (state.catalogLoaded && !force)) return;
  if (state.catalogLoading) {
    if (!force) return state.catalogLoading;
    await state.catalogLoading;
    return loadCatalogInBackground(true);
  }
  if (state.catalogError && !force) return;
  state.catalogError = '';
  state.catalogLoading = api("/api/catalog", {retryPrompt:false, manualProgress:false, timeoutMs:60000})
    .then(result => {
      if (!Array.isArray(result.catalog)) throw new Error('Resposta inválida ao carregar os anúncios.');
      state.data.catalog = result.catalog;
      state.data.catalog_counts = result.catalog_counts || state.data.catalog_counts || {};
      state.data.sale_fee_progress = result.sale_fee_progress || state.data.sale_fee_progress || {};
      state.data.sku_costs = result.sku_costs || state.data.sku_costs || {};
      state.data.sku_last_sales = result.sku_last_sales || state.data.sku_last_sales || {};
      state.catalogLoaded = true;
      state.catalogFetchedAt = Date.now();
      loadItemLogsInBackground(force);
    })
    .catch(error => {
      state.catalogError = error.message || 'Não foi possível carregar os anúncios.';
      showToast(state.catalogError, 'error');
    })
    .finally(() => {
      state.catalogLoading = null;
      render();
    });
  return state.catalogLoading;
}

async function checkSession() {
  const result = await api("/api/auth/me", {manualProgress:false,retryPrompt:false,timeoutMs:15000});
  if (result.setup_required) {
    showSetup();
    return;
  }
  if (!result.authenticated) {
    showLogin();
    return;
  }
  state.currentUser = result.user;
  showApp();
  await load();
}

function showLogin() {
  document.body.classList.remove("is-authenticated", "auth-loading", "needs-setup");
  document.body.classList.add("needs-auth");
}

function showSetup() {
  document.body.classList.remove("is-authenticated", "auth-loading", "needs-auth");
  document.body.classList.add("needs-setup");
}

function showApp() {
  document.body.classList.remove("needs-auth", "needs-setup", "auth-loading");
  document.body.classList.add("is-authenticated");
}

function paginate(items, page, pageSize = PAGE_SIZE) {
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, Number(page) || 1), pages);
  const start = (current - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    current,
    pages,
    total,
    start,
    pageSize,
  };
}

function paginationHtml(key, pageInfo) {
  const pageSize = pageInfo?.pageSize || PAGE_SIZE;
  if (!pageInfo || pageInfo.total <= pageSize) {
    return pageInfo?.total ? `<div class="pagination-info">${pageInfo.total} resultado(s)</div>` : "";
  }
  const buttons = [];
  const add = (page, label = page) => {
    buttons.push(`<button class="${page === pageInfo.current ? "active" : ""}" type="button" data-page-key="${key}" data-page="${page}">${label}</button>`);
  };
  add(Math.max(1, pageInfo.current - 1), "Anterior");
  const from = Math.max(1, pageInfo.current - 2);
  const to = Math.min(pageInfo.pages, pageInfo.current + 2);
  if (from > 1) add(1);
  for (let page = from; page <= to; page += 1) add(page);
  if (to < pageInfo.pages) add(pageInfo.pages);
  add(Math.min(pageInfo.pages, pageInfo.current + 1), "Próxima");
  return `
    <div class="pagination">
      <span>${pageInfo.total} resultado(s) · página ${pageInfo.current} de ${pageInfo.pages}</span>
      <div>${buttons.join("")}</div>
    </div>
  `;
}

function renderCurrentUser() {
  const user = state.currentUser;
  if (!user) return;
  const name = document.querySelector("#current-user-name");
  const avatar = document.querySelector("#current-user-avatar");
  if (name) name.textContent = user.name || user.email;
  if (avatar) avatar.textContent = (user.name || user.email || "U").slice(0, 1).toUpperCase();
  document.body.dataset.role = user.role || "viewer";
  renderPermissionUi();
}

function canManageOAuth() {
  return state.currentUser?.role === "master";
}

function canManageUsers() {
  return ["master", "admin"].includes(state.currentUser?.role);
}

function userAccess() {
  return state.currentUser?.role === "custom" ? (state.currentUser.access || { pages: [], reports: [], can_edit: false }) : null;
}

function routeAllowed(route) {
  const access = userAccess();
  if (!access) return true;
  return (access.pages || []).includes(route);
}

function reportAllowed(section) {
  const access = userAccess();
  if (!access) return true;
  return (access.pages || []).includes("relatorios") && (access.reports || []).includes(section);
}

function firstAllowedRoute() {
  const access = userAccess();
  if (!access) return "dashboard";
  return Object.keys(pageTitles).find((route) => (access.pages || []).includes(route)) || "";
}

function applyAccessToMenu() {
  const access = userAccess();
  document.querySelectorAll("nav a[data-route]").forEach((link) => {
    if (access) link.hidden = !routeAllowed(link.dataset.route);
    else if (link.dataset.accessHidden) link.hidden = false;
    link.dataset.accessHidden = access && link.hidden ? "1" : "";
  });
  // Hide a menu group when none of its pages is available.
  document.querySelectorAll("nav .nav-group").forEach((group) => {
    let node = group.nextElementSibling;
    let visible = false;
    while (node && !node.classList.contains("nav-group")) {
      if (node.matches("a[data-route]") && !node.hidden) visible = true;
      node = node.nextElementSibling;
    }
    group.hidden = Boolean(access) && !visible;
  });
  document.querySelectorAll("#reports-section-select option[value]").forEach((option) => {
    if (!option.value) return;
    option.hidden = !reportAllowed(option.value);
    option.disabled = option.hidden;
  });
  if (state.reportsSection && !reportAllowed(state.reportsSection)) state.reportsSection = "";
  document.body.classList.toggle("access-read-only", Boolean(access) && !access.can_edit);
  document.body.classList.toggle("access-limited", Boolean(access));
}

function renderPermissionUi() {
  applyAccessToMenu();
  document.querySelectorAll("[data-master-only]").forEach((node) => {
    node.hidden = !canManageOAuth();
  });
  document.querySelectorAll("[data-non-master-only]").forEach((node) => {
    node.hidden = canManageOAuth();
  });
  document.querySelectorAll("[data-users-admin-only]").forEach((node) => {
    node.hidden = !canManageUsers();
  });
  document.querySelectorAll("[data-customers-admin-only]").forEach((node) => {
    node.hidden = !canManageUsers();
  });
  document.querySelectorAll('#users-form select[name="role"] option[value="master"]').forEach((node) => {
    node.hidden = !canManageOAuth();
    node.disabled = !canManageOAuth();
  });
  const createRole = document.querySelector('#users-form select[name="role"]');
  if (createRole && !canManageOAuth() && createRole.value === "master") {
    createRole.value = "admin";
  }
}

function tenantLabel(meta, data) {
  const official = data.accounts.filter((account) => account.official).length;
  const total = data.accounts.length;
  return `${official}/${total} contas conectadas`;
}

function setRoute() {
  const route = (location.hash.replace("#/", "") || "dashboard").split("?")[0];
  const legacyStatistics = route === "estatisticas";
  const requestedRoute = route === "clientes" && !canManageUsers()
    ? "dashboard" : legacyStatistics ? "relatorios" : (pageTitles[route] ? route : "dashboard");
  if (legacyStatistics) state.reportsSection = reportAllowed("statistics") ? "statistics" : "";
  state.route = routeAllowed(requestedRoute) ? requestedRoute : (firstAllowedRoute() || "sem-acesso");
  if (state.route === "sem-acesso") {
    document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
    document.querySelector("#page-eyebrow").textContent = "Acesso";
    document.querySelector("#page-title").textContent = "Nenhuma página liberada";
    showToast("Seu perfil de acesso não tem páginas liberadas. Fale com o administrador.", "error");
    return;
  }
  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  document.querySelector(`#page-${state.route}`).classList.add("active");
  document.querySelectorAll("nav a").forEach((link) => link.classList.toggle("active", link.dataset.route === state.route));
  document.querySelector("#page-eyebrow").textContent = pageTitles[state.route][0];
  document.querySelector("#page-title").textContent = pageTitles[state.route][1];
  window.requestAnimationFrame(() => centerMobileNavigation(false));
}

function centerMobileNavigation(smooth = true) {
  if (!window.matchMedia("(max-width: 780px)").matches) return;
  const nav = document.querySelector(".sidebar nav");
  const active = nav?.querySelector("a.active");
  if (!nav || !active) return;
  const left = Math.max(0, active.offsetLeft - ((nav.clientWidth - active.offsetWidth) / 2));
  nav.scrollTo({ left, behavior: smooth ? "smooth" : "auto" });
}

function routeParams() {
  const query = location.hash.split("?")[1] || "";
  return new URLSearchParams(query);
}

function render() {
  setRoute();
  if (state.route === "sem-acesso") return;
  renderSummary();
  renderRoute();
  renderPermissionUi();
}

function renderRoute() {
  if (!state.data) return;
  if (["catalogo", "anuncios", "copiar", "kits"].includes(state.route) && state.catalogLoaded && Date.now()-(state.catalogFetchedAt||0)>60000 && !state.catalogLoading) loadCatalogInBackground(true);
  if (["catalogo", "anuncios", "copiar", "kits", "custos", "compras"].includes(state.route) && !state.catalogLoaded) {
    loadCatalogInBackground();
  }
  const routeRenderers = {
    dashboard: renderDashboard,
    analitico: renderAnalytics,
    clientes: renderCustomers,
    estatisticas: renderStatistics,
    custos: renderCosts,
    metas: () => window.salesGoalsPage?.open(),
    compras: renderPurchases,
    relatorios: renderReportsHub,
    contas: () => {
      renderAccounts();
      renderMeliConfig();
    },
    catalogo: renderCatalog,
    anuncios: renderAds,
    anunciar: renderAssistedPublisher,
    copiar: renderClone,
    kits: renderKits,
    codigos: renderInternalCodes,
    concorrentes: renderCompetitors,
    scan: renderScan,
    devolucoes: renderReturns,
    alertas: () => {
      renderAlerts();
      renderNotificationForm();
    },
    usuarios: renderUsers,
  };
  (routeRenderers[state.route] || renderDashboard)();
}

// ---- Internal EAN-13 codes (GS1 040-049, restricted circulation) ----

async function loadInternalCodes(force = false) {
  if (state.internalCodes?.loading || (state.internalCodes?.loaded && !force)) return;
  state.internalCodes = { ...(state.internalCodes || {}), loading: true };
  try {
    const result = await api("/api/internal-codes", { manualProgress: false });
    state.internalCodes = { loaded: true, codes: result.codes || [], total: result.total || 0 };
  } catch (error) {
    state.internalCodes = { loaded: true, codes: [], total: 0, error: error.message };
  }
  renderInternalCodes();
}

function internalCodesCsv(rows) {
  const lines = [["codigo", "gerado_em", "gerado_por", "observacao", "conferido_no_mercado_livre"],
    ...rows.map((row) => [row.code, row.created_at, row.created_by, row.note, row.meli_checked ? "sim" : "nao"])];
  return lines.map((line) => line.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(";")).join("\n");
}

function downloadInternalCodes(rows, name) {
  const blob = new Blob(["﻿" + internalCodesCsv(rows)], { type: "text/csv;charset=utf-8" });
  const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function renderInternalCodes() {
  const history = document.querySelector("#codes-history");
  if (!history) return;
  if (!state.internalCodes?.loaded) {
    history.innerHTML = `<div class="notice">Carregando códigos já gerados…</div>`;
    loadInternalCodes();
    return;
  }
  const { codes = [], total = 0, error = "" } = state.internalCodes;
  document.querySelector("#codes-total").textContent = `${total.toLocaleString("pt-BR")} código(s)`;
  history.innerHTML = error
    ? `<div class="notice danger-notice">${escapeText(error)}</div>`
    : codes.length
      ? `<table class="codes-table"><thead><tr><th>Código</th><th>Gerado em</th><th>Por</th><th>Observação</th><th>Mercado Livre</th></tr></thead><tbody>${codes.slice(0, 200).map((row) => `
          <tr><td>${copyChip("EAN", row.code)}</td><td>${escapeText(row.created_at || "")}</td><td>${escapeText(row.created_by || "-")}</td>
          <td>${escapeText(row.note || "")}</td><td>${row.meli_checked ? "Conferido" : "Não conferido"}</td></tr>`).join("")}</tbody></table>
          ${codes.length > 200 ? `<small>Mostrando os 200 mais recentes. Use "Baixar todos (CSV)" para a lista completa.</small>` : ""}`
      : `<div class="notice">Nenhum código gerado ainda.</div>`;
}

document.querySelector("#codes-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const button = form.querySelector('button[type="submit"]');
  const status = document.querySelector("#codes-status");
  const resultBox = document.querySelector("#codes-result");
  const body = {
    prefix: form.elements.prefix.value.trim(),
    quantity: Number(form.elements.quantity.value || 1),
    note: form.elements.note.value.trim(),
    meli_check: form.elements.meli_check.checked,
  };
  button.disabled = true;
  status.textContent = "Gerando…";
  try {
    const queued = await api("/api/internal-codes/generate", { method: "POST", body: JSON.stringify(body) });
    const result = await waitForAsyncOperation(queued, (message) => { status.textContent = message || "Gerando…"; });
    const codes = result.codes || [];
    state.lastInternalCodes = codes;
    resultBox.hidden = false;
    resultBox.innerHTML = `
      <div class="codes-result-head"><strong>${codes.length} código(s) novo(s)${body.meli_check ? ", conferidos no Mercado Livre" : ""}</strong>
        <span><button class="ghost mini-button" type="button" data-codes-copy>Copiar todos</button>
        <button class="ghost mini-button" type="button" data-codes-export="last">Baixar CSV</button></span></div>
      <div class="codes-list">${codes.map((row) => copyChip("EAN", row.code)).join("")}</div>
      ${result.skipped?.length ? `<small>${result.skipped.length} número(s) pulado(s) por já estarem em uso: ${escapeText(result.skipped.slice(0, 5).map((row) => `${row.code} (${row.reason})`).join("; "))}${result.skipped.length > 5 ? "…" : ""}</small>` : ""}
      <small>Ainda livres neste prefixo: ${Number(result.remaining || 0).toLocaleString("pt-BR")}.</small>`;
    status.textContent = "";
    showToast(`${codes.length} código(s) gerado(s).`);
    loadInternalCodes(true);
  } catch (error) {
    status.textContent = "";
    showToast(error.message || "Não foi possível gerar os códigos.", "error");
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#codes-check-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const box = document.querySelector("#codes-check-result");
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  box.hidden = false;
  box.className = "codes-check-result";
  box.innerHTML = "<small>Conferindo…</small>";
  try {
    const queued = await api("/api/internal-codes/check", { method: "POST", body: JSON.stringify({ code: form.elements.code.value, meli_check: true }) });
    const r = await waitForAsyncOperation(queued);
    const lines = [];
    lines.push(r.valid ? `Dígito verificador correto (${escapeText(r.type)}).` : escapeText(r.message || "Código inválido."));
    if (r.valid) {
      lines.push(`Faixa: ${escapeText(r.range || "-")}.`);
      lines.push(r.generated_here ? `Gerado aqui em ${escapeText(r.generated.created_at || "")}${r.generated.note ? ` (${escapeText(r.generated.note)})` : ""}.` : "Não foi gerado por este app.");
      lines.push(r.listings?.length ? `Usado como GTIN nos seus anúncios: ${escapeText(r.listings.join(", "))}.` : "Não é usado como GTIN nos seus anúncios.");
      lines.push(r.meli_error ? `Não foi possível consultar o Mercado Livre: ${escapeText(r.meli_error)}.`
        : r.meli_found ? "Existe no catálogo do Mercado Livre." : "Não existe no catálogo do Mercado Livre.");
    }
    box.className = `codes-check-result ${r.valid ? "success" : "danger"}`;
    box.innerHTML = lines.map((line) => `<p>${line}</p>`).join("");
  } catch (error) {
    box.className = "codes-check-result danger";
    box.innerHTML = `<p>${escapeText(error.message || "Não foi possível conferir o código.")}</p>`;
  } finally {
    button.disabled = false;
  }
});

document.addEventListener("click", (event) => {
  const exportButton = event.target.closest("[data-codes-export]");
  if (exportButton) {
    const rows = exportButton.dataset.codesExport === "last" ? (state.lastInternalCodes || []) : (state.internalCodes?.codes || []);
    if (!rows.length) return showToast("Nenhum código para baixar.", "error");
    downloadInternalCodes(rows, `codigos-ean-${new Date().toISOString().slice(0, 10)}.csv`);
    return;
  }
  if (event.target.closest("[data-codes-copy]")) {
    const text = (state.lastInternalCodes || []).map((row) => row.code).join("\n");
    navigator.clipboard?.writeText(text).then(() => showToast("Códigos copiados.")).catch(() => showToast("Não foi possível copiar.", "error"));
  }
});

function renderReportsHub() {
  const selector = document.querySelector("#reports-section-select");
  if (!selector) return;
  selector.value = state.reportsSection || "";
  document.querySelectorAll("[data-report-section]").forEach((section) => {
    section.hidden = section.dataset.reportSection !== (state.reportsSection === "replenishment" ? "brand" : state.reportsSection);
  });
  if (state.reportsSection === "statistics") {
    const host = document.querySelector("#reports-statistics-host");
    const panel = document.querySelector("#page-estatisticas .statistics-panel");
    if (host && panel && panel.parentElement !== host) host.appendChild(panel);
    renderStatistics();
  }
  if (state.reportsSection === "sales") renderSalesReport();
  if (["brand", "replenishment"].includes(state.reportsSection)) {
    if (!state.catalogLoaded) loadCatalogInBackground();
    renderBrandSalesReport();
  }
  if (state.reportsSection === "equalization") {
    if (!state.catalogLoaded && state.equalizationReady) loadCatalogInBackground();
    renderEqualizationReports();
  }
  if (state.reportsSection === "price-changes") {
    if (!state.priceChanges && !state.priceChangesLoading) loadPriceChanges();
    else renderPriceChanges();
  }
}

const PRICE_CHANGE_GROUP_LABELS = {
  day: "Por data", sku: "Por SKU", listing_type: "Por tipo de anúncio", modality: "Catálogo / tradicional",
  origin: "Por origem", user: "Por usuário", account: "Por conta",
};

function priceChangeFilters() {
  const form = document.querySelector("#price-changes-form");
  if (!form) return {};
  const filters = Object.fromEntries(new FormData(form).entries());
  filters.group = state.priceChangesGroup || "day";
  return filters;
}

async function loadPriceChanges() {
  const form = document.querySelector("#price-changes-form");
  if (form && !form.elements.date_from.value && !state.priceChangesDefaulted) {
    const today = new Date();
    form.elements.date_from.value = localDateValue(new Date(today.getFullYear(), today.getMonth(), 1));
    form.elements.date_to.value = localDateValue(today);
    state.priceChangesDefaulted = true;
  }
  state.priceChangesLoading = true;
  state.priceChangesError = "";
  renderPriceChanges();
  try {
    state.priceChanges = await api("/api/price-changes/query", { method: "POST", manualProgress: false, body: JSON.stringify(priceChangeFilters()) });
    state.priceChangesPage = 1;
  } catch (error) {
    state.priceChangesError = error.message || "Não foi possível consultar as alterações de preço.";
  } finally {
    state.priceChangesLoading = false;
    renderPriceChanges();
  }
}

function fillPriceChangeOptions(result) {
  const form = document.querySelector("#price-changes-form");
  if (!form || !result?.options) return;
  const fill = (name, values, allLabel) => {
    const select = form.elements[name];
    const current = select.value;
    select.innerHTML = `<option value="all">${allLabel}</option>${values.map(([value, label]) => `<option value="${escapeAttr(value)}">${escapeText(label)}</option>`).join("")}`;
    select.value = [...select.options].some((option) => option.value === current) ? current : "all";
  };
  const pairs = (values) => (values || []).map((value) => [value, value]);
  fill("account", pairs(result.options.account), "Todas");
  fill("listing_type_id", result.options.listing_types || [], "Todos");
  fill("modality", pairs(result.options.modality), "Todos");
  fill("origin", pairs(result.options.origin), "Todas");
  fill("user", pairs(result.options.user), "Todos");
}

function priceChangeMoney(value) {
  return value === null || value === undefined || value === "" ? "—" : money.format(Number(value));
}

function priceChangePercent(value) {
  if (value === null || value === undefined || value === "") return "—";
  const number = Number(value);
  return `<span class="${number > 0 ? "price-up" : number < 0 ? "price-down" : ""}">${number > 0 ? "+" : ""}${number.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%</span>`;
}

function priceChangeDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? escapeText(value) : date.toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
}

function renderPriceChanges() {
  const content = document.querySelector("#price-changes-content");
  if (!content) return;
  if (state.priceChangesLoading) {
    content.innerHTML = `<div class="statistics-loading"><span></span><strong>Consolidando o histórico de preços...</strong></div>`;
    return;
  }
  if (state.priceChangesError) {
    content.innerHTML = `<div class="notice danger-notice">${escapeText(state.priceChangesError)}</div>`;
    return;
  }
  const result = state.priceChanges;
  if (!result) {
    content.innerHTML = "";
    return;
  }
  fillPriceChangeOptions(result);
  const since = document.querySelector("#price-changes-since");
  if (since && result.history_since) since.textContent = `Todas as mudanças de preço feitas pela aplicação (histórico desde ${priceChangeDate(result.history_since)}): em massa, manuais, planilha, agendamentos, metas e ganhar catálogo.`;
  const summary = result.summary || {};
  const group = result.group || "day";
  const groupLabel = (PRICE_CHANGE_GROUP_LABELS[group] || "").replace(/^Por /, "");
  const groups = result.groups || [];
  const pageInfo = paginate(result.rows || [], state.priceChangesPage || 1, 50);
  state.priceChangesPage = pageInfo.current;
  content.innerHTML = `
    <div class="price-changes-kpis">
      <article><span>Alterações</span><strong>${Number(summary.changes || 0).toLocaleString("pt-BR")}</strong></article>
      <article><span>Anúncios / SKUs</span><strong>${Number(summary.items || 0).toLocaleString("pt-BR")} / ${Number(summary.skus || 0).toLocaleString("pt-BR")}</strong></article>
      <article><span>Aumentos</span><strong class="price-up">${Number(summary.increases || 0).toLocaleString("pt-BR")}</strong></article>
      <article><span>Reduções</span><strong class="price-down">${Number(summary.decreases || 0).toLocaleString("pt-BR")}</strong></article>
      <article><span>Variação média</span><strong>${priceChangePercent(summary.average_change_percent)}</strong></article>
    </div>
    <div class="price-changes-groups" role="tablist">${Object.entries(PRICE_CHANGE_GROUP_LABELS).map(([key, label]) => `<button type="button" class="${key === group ? "active" : ""}" data-price-change-group="${key}">${label}</button>`).join("")}</div>
    <div class="analytics-table-wrap"><table class="analytics-table price-changes-table"><thead><tr><th>${escapeText(groupLabel.charAt(0).toUpperCase() + groupLabel.slice(1))}</th>${group === "sku" ? "<th>Produto</th>" : ""}<th>Alterações</th><th>Anúncios</th><th>SKUs</th><th>Aumentos</th><th>Reduções</th><th>Variação média</th><th>Última alteração</th></tr></thead>
      <tbody>${groups.map((row) => `<tr><td><strong>${escapeText(group === "day" ? analyticsDateLabel(row.key) : row.key)}</strong></td>${group === "sku" ? `<td>${escapeText(row.title || "")}</td>` : ""}<td>${Number(row.changes).toLocaleString("pt-BR")}</td><td>${Number(row.items).toLocaleString("pt-BR")}</td><td>${Number(row.skus).toLocaleString("pt-BR")}</td><td>${Number(row.increases).toLocaleString("pt-BR")}</td><td>${Number(row.decreases).toLocaleString("pt-BR")}</td><td>${priceChangePercent(row.average_change_percent)}</td><td>${priceChangeDate(row.last)}</td></tr>`).join("") || `<tr><td colspan="9">Nenhuma alteração de preço com estes filtros.</td></tr>`}</tbody></table></div>
    <h3 class="price-changes-detail-title">Alterações detalhadas</h3>
    ${result.truncated ? `<div class="notice analytics-warning">A tela mostra as ${Number((result.rows || []).length).toLocaleString("pt-BR")} alterações mais recentes; o Excel detalhado traz todas.</div>` : ""}
    ${paginationHtml("priceChangesPage", pageInfo)}
    <div class="analytics-table-wrap"><table class="analytics-table price-changes-table"><thead><tr><th>Data</th><th>Conta</th><th>SKU</th><th>Anúncio</th><th>Tipo</th><th>De</th><th>Para</th><th>Variação</th><th>Origem</th><th>Usuário</th></tr></thead>
      <tbody>${pageInfo.items.map((row) => `<tr><td>${priceChangeDate(row.date)}</td><td>${escapeText(row.account)}</td><td><strong>${escapeText(row.sku)}</strong></td><td><span title="${escapeAttr(row.title)}">${escapeText(row.item_id)}</span><small>${escapeText(row.title)}</small></td><td>${escapeText(row.listing_type)}<small>${escapeText(row.modality)}</small></td><td>${priceChangeMoney(row.from_price)}</td><td><strong>${priceChangeMoney(row.to_price)}</strong></td><td>${priceChangePercent(row.change_percent)}</td><td>${escapeText(row.origin)}<small>${escapeText(row.action)}</small></td><td>${escapeText(row.user)}</td></tr>`).join("") || `<tr><td colspan="10">Nenhuma alteração de preço com estes filtros.</td></tr>`}</tbody></table></div>`;
}

document.querySelector("#price-changes-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  loadPriceChanges();
});

document.addEventListener("click", (event) => {
  const groupButton = event.target.closest("[data-price-change-group]");
  if (!groupButton) return;
  state.priceChangesGroup = groupButton.dataset.priceChangeGroup;
  loadPriceChanges();
});

// Wide report tables: every cell gets its column name so the table can turn
// into labelled cards on phones (CSS), without changing each renderer.
const RESPONSIVE_TABLE_SELECTOR = "table.brand-report-table, table.purchase-table, table.equalization-table, table.analytics-table, table.customer-purchase-table, table.codes-table";

function labelResponsiveTables(root = document) {
  root.querySelectorAll(RESPONSIVE_TABLE_SELECTOR).forEach((table) => {
    const heads = [...table.querySelectorAll("thead tr:last-child th")].map((th) => th.textContent.replace(/\s+/g, " ").trim());
    if (!heads.length) return;
    table.classList.add("responsive-table");
    table.querySelectorAll("tbody tr").forEach((tr) => {
      let index = 0;
      [...tr.children].forEach((cell) => {
        const span = Number(cell.colSpan || 1);
        if (span === 1 && heads[index] && cell.dataset.label !== heads[index]) cell.dataset.label = heads[index];
        index += span;
      });
    });
  });
}

let responsiveTablesFrame = 0;
new MutationObserver(() => {
  if (responsiveTablesFrame) return;
  responsiveTablesFrame = window.requestAnimationFrame(() => {
    responsiveTablesFrame = 0;
    labelResponsiveTables();
  });
}).observe(document.body, { childList: true, subtree: true });

function scheduleRender(key, callback, delay = 120) {
  window.clearTimeout(renderTimers[key]);
  renderTimers[key] = window.setTimeout(callback, delay);
}

function connectedAccounts() {
  return state.data.accounts.filter(
    (account) => account.official && account.status === "connected" && account.id
  );
}

const analyticsPalette = ["#ffcc00", "#0a84ff", "#30d158", "#bf5af2", "#ff9f0a", "#64d2ff", "#ff375f", "#ac8e68"];

function analyticsSparkline(rows, pick, tone = "current") {
  const values = (rows || []).map(pick).map(Number).filter(Number.isFinite);
  if (values.length < 2) return "";
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const W = 120, H = 36;
  const points = values.map((value, index) => [(index / (values.length - 1)) * W, H - 3 - ((value - min) / span) * (H - 8)]);
  const line = points.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return `<svg class="analytics-spark ${tone}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="fill" d="${line} L${W},${H} L0,${H} Z"/><path class="stroke" d="${line}"/></svg>`;
}

function analyticsDateLabel(value) {
  const [year, month, day] = String(value || "").split("-");
  return year && month && day ? `${day}/${month}/${year}` : "—";
}

function analyticsCompactNumber(value, currency = false) {
  const number = Number(value || 0);
  const absolute = Math.abs(number);
  const compact = absolute >= 1000000
    ? `${(number / 1000000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`
    : absolute >= 1000
      ? `${(number / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 0 })} mil`
      : number.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
  return currency ? `R$ ${compact}` : compact;
}

function analyticsDelta(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return `<span class="analytics-delta neutral">Sem base anterior</span>`;
  }
  const number = Number(value);
  const tone = number > 0 ? "positive" : number < 0 ? "negative" : "neutral";
  const arrow = number > 0 ? "↑" : number < 0 ? "↓" : "→";
  return `<span class="analytics-delta ${tone}">${arrow} ${Math.abs(number).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</span>`;
}

function analyticsSeriesChart(current, comparison, field, currency = false) {
  const currentRows = current?.daily || [];
  const comparisonRows = comparison?.daily || [];
  const count = Math.max(currentRows.length, comparisonRows.length, 2);
  const values = [...currentRows, ...comparisonRows].map((row) => Number(row[field] || 0));
  const maximum = Math.max(1, ...values);
  const width = 1000;
  const height = 300;
  const left = 76;
  const right = 20;
  const top = 20;
  const bottom = 42;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const x = (index) => left + ((Number(index || 1) - 1) / Math.max(1, count - 1)) * plotWidth;
  const y = (value) => top + plotHeight - (Number(value || 0) / maximum) * plotHeight;
  const pathFor = (rows) => rows.map((row, index) => `${index ? "L" : "M"}${x(row.index).toFixed(1)},${y(row[field]).toFixed(1)}`).join(" ");
  const areaFor = (rows) => rows.length
    ? `${pathFor(rows)} L${x(rows.at(-1).index).toFixed(1)},${top + plotHeight} L${x(rows[0].index).toFixed(1)},${top + plotHeight} Z`
    : "";
  const ticks = Array.from({ length: 5 }, (_, index) => {
    const ratio = index / 4;
    const value = maximum * (1 - ratio);
    const tickY = top + plotHeight * ratio;
    return `<g><line x1="${left}" y1="${tickY}" x2="${width - right}" y2="${tickY}" class="analytics-grid-line"/><text x="${left - 10}" y="${tickY + 4}" text-anchor="end" class="analytics-axis-label">${escapeText(analyticsCompactNumber(value, currency))}</text></g>`;
  }).join("");
  const tickIndexes = [...new Set([1, Math.ceil(count * .25), Math.ceil(count * .5), Math.ceil(count * .75), count])];
  const xTicks = tickIndexes.map((index) => `<text x="${x(index)}" y="${height - 12}" text-anchor="middle" class="analytics-axis-label">${index}</text>`).join("");
  const gradientId = field === "revenue" ? "analytics-current-revenue" : "analytics-current-orders";
  const comparisonGradientId = `${gradientId}-comparison`;
  const exactValue = (value) => currency
    ? money.format(Number(value || 0))
    : Number(value || 0).toLocaleString("pt-BR");
  const currentByIndex = new Map(currentRows.map((row) => [Number(row.index), row]));
  const comparisonByIndex = new Map(comparisonRows.map((row) => [Number(row.index), row]));
  const hoverColumns = Array.from({ length: count }, (_, offset) => {
    const index = offset + 1;
    const currentRow = currentByIndex.get(index);
    const comparisonRow = comparisonByIndex.get(index);
    const centerX = x(index);
    const previousX = index === 1 ? left : (x(index - 1) + centerX) / 2;
    const nextX = index === count ? width - right : (centerX + x(index + 1)) / 2;
    const currentY = currentRow ? y(currentRow[field]) : null;
    const comparisonY = comparisonRow ? y(comparisonRow[field]) : null;
    const tooltipWidth = 238;
    const tooltipHeight = 102;
    const tooltipX = Math.max(left, Math.min(width - right - tooltipWidth, centerX - tooltipWidth / 2));
    const highestPoint = Math.min(...[currentY, comparisonY].filter((value) => value !== null));
    const tooltipY = Math.max(4, Math.min(top + plotHeight - tooltipHeight - 8, highestPoint - tooltipHeight - 12));
    const currentLabel = current?.label || "Período atual";
    const comparisonLabel = comparison?.label || "Período anterior";
    const aria = `Dia ${index}. ${currentLabel}: ${currentRow ? exactValue(currentRow[field]) : "sem dado"}. ${comparisonLabel}: ${comparisonRow ? exactValue(comparisonRow[field]) : "sem dado"}.`;
    const tooltipRow = (row, tone, label) => `<div class="analytics-tooltip-row"><i class="${tone}"></i><span><b>${escapeText(label)}</b><small>${row ? analyticsDateLabel(row.date) : "Sem data correspondente"}</small></span><strong>${row ? escapeText(exactValue(row[field])) : "—"}</strong></div>`;
    return `<g class="analytics-hover-group" tabindex="0" aria-label="${escapeAttr(aria)}">
      <rect x="${previousX.toFixed(1)}" y="${top}" width="${Math.max(1, nextX - previousX).toFixed(1)}" height="${plotHeight}" class="analytics-hover-target"/>
      <line x1="${centerX.toFixed(1)}" y1="${top}" x2="${centerX.toFixed(1)}" y2="${top + plotHeight}" class="analytics-hover-guide"/>
      ${comparisonRow ? `<circle cx="${centerX.toFixed(1)}" cy="${comparisonY.toFixed(1)}" r="5" class="analytics-hover-marker comparison"/>` : ""}
      ${currentRow ? `<circle cx="${centerX.toFixed(1)}" cy="${currentY.toFixed(1)}" r="5" class="analytics-hover-marker current"/>` : ""}
      <foreignObject x="${tooltipX.toFixed(1)}" y="${tooltipY.toFixed(1)}" width="${tooltipWidth}" height="${tooltipHeight}" class="analytics-floating-tooltip"><div xmlns="http://www.w3.org/1999/xhtml"><em>Dia ${index}</em>${tooltipRow(comparisonRow, "comparison", comparisonLabel)}${tooltipRow(currentRow, "current", currentLabel)}</div></foreignObject>
    </g>`;
  }).join("");
  return `<div class="analytics-chart-scroll"><svg class="analytics-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Comparativo de ${field === "revenue" ? "faturamento" : "pedidos"}">
    <defs>
      <linearGradient id="${gradientId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd60a" stop-opacity=".2"/><stop offset="1" stop-color="#ffd60a" stop-opacity="0"/></linearGradient>
      <linearGradient id="${comparisonGradientId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e8e93" stop-opacity=".12"/><stop offset="1" stop-color="#8e8e93" stop-opacity="0"/></linearGradient>
    </defs>
    ${ticks}${xTicks}
    ${areaFor(comparisonRows) ? `<path d="${areaFor(comparisonRows)}" fill="url(#${comparisonGradientId})"/>` : ""}
    ${areaFor(currentRows) ? `<path d="${areaFor(currentRows)}" fill="url(#${gradientId})"/>` : ""}
    ${pathFor(comparisonRows) ? `<path d="${pathFor(comparisonRows)}" class="analytics-line comparison"/>` : ""}
    ${pathFor(currentRows) ? `<path d="${pathFor(currentRows)}" class="analytics-line current"/>` : ""}
    ${hoverColumns}
  </svg></div>`;
}

function analyticsDonut(entries, valueField, shareField, total, currency = false) {
  const rows = (entries || []).filter((row) => Number(row[valueField] || 0) > 0);
  let cursor = 0;
  const segments = rows.map((row, index) => {
    const share = Math.max(0, Number(row[shareField] || 0));
    const offset = cursor;
    cursor += share;
    const value = currency ? money.format(row[valueField] || 0) : Number(row[valueField] || 0).toLocaleString("pt-BR");
    const title = `${row.label} · ${share.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% · ${value}`;
    const expandable = Array.isArray(row.children) && row.children.length;
    const color = analyticsPalette[index % analyticsPalette.length];
    return `<circle class="analytics-donut-segment${expandable ? " expandable" : ""}" data-donut-tooltip data-tooltip-label="${escapeAttr(row.label)}" data-tooltip-detail="${escapeAttr(`${share.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% · ${value}`)}" data-tooltip-color="${color}" ${expandable ? `data-expand-other-brands aria-expanded="false"` : ""} cx="60" cy="60" r="46" pathLength="100" fill="none" stroke="${color}" stroke-width="14" stroke-dasharray="${Math.max(0, Math.min(100, share) - (rows.length > 1 ? 0.8 : 0))} ${Math.max(0, 100 - share + (rows.length > 1 ? 0.8 : 0))}" stroke-dashoffset="${-offset}" transform="rotate(-90 60 60)" tabindex="0" aria-label="${escapeAttr(`${title}${expandable ? ". Clique para detalhar." : ""}`)}"></circle>`;
  }).join("");
  const expandableRow = rows.find((row) => Array.isArray(row.children) && row.children.length);
  const detail = expandableRow ? `<div class="analytics-other-brands-detail" data-other-brands-detail hidden><div class="analytics-other-brands-heading"><span><strong>Detalhamento de outras marcas</strong><small>${expandableRow.children.length} marca(s) agrupada(s)</small></span><button type="button" class="ghost compact" data-expand-other-brands aria-expanded="false">Fechar</button></div><div class="analytics-other-brands-list">${expandableRow.children.map((child) => `<div><strong>${escapeText(child.label)}</strong><span>${Number(child.revenue_share || 0).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%</span><b>${money.format(child.revenue || 0)}</b></div>`).join("")}</div></div>` : "";
  return `<div class="analytics-donut-block"><div class="analytics-donut-layout">
    <div class="analytics-donut"><svg class="analytics-donut-svg" viewBox="0 0 120 120" role="img" aria-label="Gráfico de participação">${segments || `<circle cx="60" cy="60" r="46" pathLength="100" fill="none" stroke="var(--panel-2)" stroke-width="14"/>`}</svg><div title="${escapeAttr(currency ? money.format(total || 0) : Number(total || 0).toLocaleString("pt-BR"))}"><small>Total</small><strong>${currency ? escapeText(analyticsCompactNumber(total, true)) : Number(total || 0).toLocaleString("pt-BR")}</strong></div></div>
    <div class="analytics-channel-legend">${rows.length ? rows.map((row, index) => {
      const detail = `${Number(row[shareField] || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% · ${currency ? money.format(row[valueField] || 0) : Number(row[valueField] || 0).toLocaleString("pt-BR")}`;
      const expandable = Array.isArray(row.children) && row.children.length;
      const tag = expandable ? "button" : "div";
      return `<${tag} ${expandable ? `type="button" data-expand-other-brands aria-expanded="false"` : ""} title="${escapeAttr(`${row.label} — ${detail}${expandable ? " — clique para detalhar" : ""}`)}"><span class="analytics-legend-dot" style="background:${analyticsPalette[index % analyticsPalette.length]}"></span><span><strong>${escapeText(row.label)}${expandable ? " ›" : ""}</strong><small>${detail}</small><span class="analytics-legend-bar" aria-hidden="true"><i style="width:${Math.max(2, Math.min(100, Number(row[shareField] || 0))).toFixed(1)}%;background:${analyticsPalette[index % analyticsPalette.length]}"></i></span></span></${tag}>`;
    }).join("") : `<p class="muted">Sem vendas no período.</p>`}</div>
  </div><div class="analytics-donut-tooltip" data-donut-floating-tooltip hidden></div>${detail}</div>`;
}

function updateAnalyticsPeriodFields() {
  const form = document.querySelector("#analytics-form");
  if (!form) return;
  const custom = form.elements.period.value === "custom";
  form.querySelectorAll("[data-analytics-custom]").forEach((node) => { node.hidden = !custom; });
}

function renderAnalytics() {
  const form = document.querySelector("#analytics-form");
  const feedback = document.querySelector("#analytics-feedback");
  const content = document.querySelector("#analytics-content");
  if (!form || !feedback || !content) return;
  const selected = form.elements.account.value || "all";
  form.elements.account.innerHTML = `<option value="all">Todas as contas</option>${connectedAccounts().map((account) => `<option value="${escapeAttr(account.id || account.seller_id)}">${escapeText(account.nickname || account.seller_id)}</option>`).join("")}`;
  if ([...form.elements.account.options].some((option) => option.value === selected)) form.elements.account.value = selected;
  const today = new Date();
  const customEnd = localDateValue(today);
  const customStartDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 29);
  if (!form.elements.date_from.value) form.elements.date_from.value = localDateValue(customStartDate);
  if (!form.elements.date_to.value) form.elements.date_to.value = customEnd;
  updateAnalyticsPeriodFields();
  feedback.innerHTML = state.analyticsLoading
    ? `<div class="statistics-loading"><span></span><strong>${escapeText(state.analyticsProgress || "Consultando vendas oficiais...")}</strong></div>`
    : state.analyticsError ? `<div class="notice danger-notice">${escapeText(state.analyticsError)}</div>` : "";
  if (!state.analytics) {
    content.innerHTML = `<div class="analytics-empty"><span class="analytics-empty-icon">↗</span><strong>Escolha uma comparação para começar</strong><p>O processamento consulta as vendas oficiais somente quando você clicar em “Analisar período”.</p></div>`;
    return;
  }
  const report = state.analytics;
  const current = report.current || {};
  const comparison = report.comparison || {};
  const changes = report.changes || {};
  const channels = report.channels || [];
  const brands = report.brands || [];
  const cache = report.cache || {};
  const cacheNote = Number(cache.requested_days || 0) > 0
    ? `<div class="analytics-cache-note"><span>⚡</span><strong>Consulta otimizada:</strong> ${Number(cache.cached_days || 0).toLocaleString("pt-BR")} dia(s)-conta reaproveitados do cache · ${Number(cache.refreshed_days || 0).toLocaleString("pt-BR")} atualizado(s) agora</div>`
    : "";
  const warning = report.warnings?.length ? `<div class="notice analytics-warning"><strong>Atenção:</strong> ${escapeText(report.warnings.join(" "))}</div>` : "";
  const truncated = report.truncated ? `<div class="notice analytics-warning">A API atingiu o limite de paginação em pelo menos uma conta; os totais podem estar parciais.</div>` : "";
  const bestDay = current.best_day;
  content.innerHTML = `
    <div class="analytics-period-banner"><div><span>Período analisado</span><strong>${escapeText(current.label || "Período atual")}</strong><small>${analyticsDateLabel(current.date_from)} a ${analyticsDateLabel(current.date_to)}</small></div><span class="analytics-versus">×</span><div><span>Base comparativa</span><strong>${escapeText(comparison.label || "Período anterior")}</strong><small>${analyticsDateLabel(comparison.date_from)} a ${analyticsDateLabel(comparison.date_to)}</small></div></div>
    ${cacheNote}
    ${warning}${truncated}
    <div class="analytics-kpi-grid">
      <article class="analytics-kpi featured kpi-revenue"><span>Faturamento</span><strong>${money.format(current.revenue || 0)}</strong>${analyticsDelta(changes.revenue)}<small>Anterior: ${money.format(comparison.revenue || 0)}</small>${analyticsSparkline(current.daily, (row) => row.revenue)}</article>
      <article class="analytics-kpi kpi-orders"><span>Pedidos</span><strong>${Number(current.orders || 0).toLocaleString("pt-BR")}</strong>${analyticsDelta(changes.orders)}<small>Anterior: ${Number(comparison.orders || 0).toLocaleString("pt-BR")}</small>${analyticsSparkline(current.daily, (row) => row.orders)}</article>
      <article class="analytics-kpi kpi-units"><span>Unidades vendidas</span><strong>${Number(current.units || 0).toLocaleString("pt-BR")}</strong>${analyticsDelta(changes.units)}<small>Anterior: ${Number(comparison.units || 0).toLocaleString("pt-BR")}</small>${analyticsSparkline(current.daily, (row) => row.units)}</article>
      <article class="analytics-kpi kpi-ticket"><span>Ticket médio</span><strong>${money.format(current.ticket || 0)}</strong>${analyticsDelta(changes.ticket)}<small>Anterior: ${money.format(comparison.ticket || 0)}</small>${analyticsSparkline(current.daily, (row) => (Number(row.orders) > 0 ? Number(row.revenue) / Number(row.orders) : NaN))}</article>
      <article class="analytics-kpi kpi-average"><span>Média diária</span><strong>${money.format(current.daily_average || 0)}</strong><small>${Number(current.days || 0).toLocaleString("pt-BR")} dia(s) analisados</small></article>
      <article class="analytics-kpi kpi-best"><span>Melhor dia</span><strong>${bestDay ? money.format(bestDay.revenue || 0) : "—"}</strong><small>${bestDay ? `${analyticsDateLabel(bestDay.date)} · ${Number(bestDay.orders || 0).toLocaleString("pt-BR")} pedido(s)` : "Sem vendas no período"}</small></article>
    </div>
    <div class="analytics-chart-grid">
      <article class="panel analytics-chart-card"><div class="analytics-card-heading"><div><span>Comparativo diário</span><h3>Faturamento</h3></div><div class="analytics-chart-legend"><span class="current">${escapeText(current.label || "Atual")}</span><span class="comparison">${escapeText(comparison.label || "Anterior")}</span></div></div>${analyticsSeriesChart(current, comparison, "revenue", true)}</article>
      <article class="panel analytics-chart-card"><div class="analytics-card-heading"><div><span>Comparativo diário</span><h3>Quantidade de pedidos</h3></div><div class="analytics-chart-legend"><span class="current">${escapeText(current.label || "Atual")}</span><span class="comparison">${escapeText(comparison.label || "Anterior")}</span></div></div>${analyticsSeriesChart(current, comparison, "orders")}</article>
    </div>
    <div class="analytics-share-grid">
      <article class="panel analytics-share-card"><div class="analytics-card-heading"><div><span>Participação por canal</span><h3>Faturamento</h3></div></div>${analyticsDonut(channels, "revenue", "revenue_share", current.revenue, true)}</article>
      <article class="panel analytics-share-card"><div class="analytics-card-heading"><div><span>Participação por canal</span><h3>Pedidos</h3></div></div>${analyticsDonut(channels, "orders", "orders_share", current.orders)}</article>
      <article class="panel analytics-share-card analytics-brand-card"><div class="analytics-card-heading"><div><span>Participação por marca</span><h3>Faturamento por marca</h3></div><small class="analytics-card-hint">Passe o mouse para ver os valores · clique em “Outras marcas” para detalhar</small></div>${analyticsDonut(brands, "revenue", "revenue_share", current.revenue, true)}</article>
    </div>
    <article class="panel analytics-table-card"><div class="analytics-card-heading"><div><span>Detalhamento</span><h3>Desempenho por conta / canal</h3></div></div><div class="analytics-table-wrap"><table class="analytics-table"><thead><tr><th>Canal</th><th>Faturamento</th><th>Participação</th><th>Variação</th><th>Pedidos</th><th>Participação</th><th>Variação</th><th>Unidades</th><th>Ticket médio</th></tr></thead><tbody>${channels.map((row, index) => `<tr><td><span class="analytics-legend-dot" style="background:${analyticsPalette[index % analyticsPalette.length]}"></span><strong>${escapeText(row.label)}</strong></td><td>${money.format(row.revenue || 0)}</td><td><span class="analytics-share-cell"><span>${Number(row.revenue_share || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</span><span class="analytics-legend-bar" aria-hidden="true"><i style="width:${Math.max(2, Math.min(100, Number(row.revenue_share || 0))).toFixed(1)}%;background:${analyticsPalette[index % analyticsPalette.length]}"></i></span></span></td><td>${analyticsDelta(row.revenue_change)}</td><td>${Number(row.orders || 0).toLocaleString("pt-BR")}</td><td><span class="analytics-share-cell"><span>${Number(row.orders_share || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</span><span class="analytics-legend-bar" aria-hidden="true"><i style="width:${Math.max(2, Math.min(100, Number(row.orders_share || 0))).toFixed(1)}%;background:${analyticsPalette[index % analyticsPalette.length]}"></i></span></span></td><td>${analyticsDelta(row.orders_change)}</td><td>${Number(row.units || 0).toLocaleString("pt-BR")}</td><td>${money.format(row.ticket || 0)}</td></tr>`).join("") || `<tr><td colspan="9">Sem dados no período.</td></tr>`}</tbody></table></div></article>
    ${analyticsCategoriesCard(report.categories || [])}
    ${analyticsFlexNeighborhoodsCard(report.flex_neighborhoods || {})}`;
}

function analyticsShareText(value) {
  return `${Number(value || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
}

function analyticsCategoriesCard(categories) {
  const metrics = (row) => `<span>${Number(row.orders || 0).toLocaleString("pt-BR")}</span><span>${Number(row.units || 0).toLocaleString("pt-BR")}</span><span>${money.format(row.revenue || 0)}</span><span>${analyticsShareText(row.revenue_share)}</span><span>${analyticsDelta(row.revenue_change)}</span><span>${money.format(row.ticket || 0)}</span>`;
  const header = `<div class="analytics-category-row analytics-category-head"><span>Categoria</span><span>Vendas</span><span>Unidades</span><span>Valor vendido</span><span>Participação</span><span>Variação</span><span>Ticket médio</span></div>`;
  const body = categories.map((row) => `<details class="analytics-category">
      <summary class="analytics-category-row"><span><strong>${escapeText(row.label)}</strong><small>${Number((row.children || []).length).toLocaleString("pt-BR")} subcategoria(s)</small></span>${metrics(row)}</summary>
      ${(row.children || []).map((child) => `<div class="analytics-category-row analytics-subcategory" title="${escapeAttr(child.path || child.label)}"><span>${escapeText(child.label)}</span>${metrics(child)}</div>`).join("")}
    </details>`).join("");
  return `<article class="panel analytics-table-card analytics-categories-card"><div class="analytics-card-heading"><div><span>Detalhamento</span><h3>Categorias e subcategorias</h3></div><small class="analytics-card-hint">Clique numa categoria para ver as subcategorias · pedidos com produtos de categorias diferentes contam em cada uma</small></div>
    <div class="analytics-category-list">${categories.length ? header + body : `<p class="analytics-empty-line">Sem vendas no período.</p>`}</div></article>`;
}

function analyticsFlexNeighborhoodsCard(flex) {
  const rows = flex.rows || [];
  const summary = Number(flex.orders || 0)
    ? `${Number(flex.orders).toLocaleString("pt-BR")} pedido(s) Flex · ${money.format(flex.revenue || 0)} · ticket médio ${money.format(flex.ticket || 0)} · ${Number(flex.neighborhoods || 0).toLocaleString("pt-BR")} bairro(s)${Number(flex.neighborhoods || 0) > rows.length ? ` (mostrando os ${rows.length} primeiros)` : ""}`
    : "Nenhuma venda Flex identificada no período.";
  const notes = [
    flex.error ? `Não foi possível ler os envios Flex: ${flex.error}` : "",
    Number(flex.unresolved || 0) ? `${Number(flex.unresolved).toLocaleString("pt-BR")} envio(s) não puderam ser consultados agora e ficaram de fora; serão tentados na próxima análise.` : "",
  ].filter(Boolean);
  return `<article class="panel analytics-table-card analytics-flex-card"><div class="analytics-card-heading"><div><span>Envios Flex</span><h3>Bairros com mais vendas Flex</h3></div><small class="analytics-card-hint">${escapeText(summary)}</small></div>
    ${notes.length ? `<div class="notice analytics-warning">${escapeText(notes.join(" "))}</div>` : ""}
    <div class="analytics-table-wrap"><table class="analytics-table"><thead><tr><th>#</th><th>Bairro</th><th>Cidade</th><th>Vendas Flex</th><th>Participação</th><th>Valor vendido</th><th>Participação</th><th>Ticket médio</th></tr></thead><tbody>${rows.map((row, index) => `<tr><td>${index + 1}</td><td><strong>${escapeText(row.neighborhood)}</strong></td><td>${escapeText([row.city, String(row.state || "").replace(/^BR-/, "")].filter(Boolean).join(" / ") || "—")}</td><td>${Number(row.orders || 0).toLocaleString("pt-BR")}</td><td><span class="analytics-share-cell"><span>${analyticsShareText(row.orders_share)}</span><span class="analytics-legend-bar" aria-hidden="true"><i style="width:${Math.max(2, Math.min(100, Number(row.orders_share || 0))).toFixed(1)}%"></i></span></span></td><td>${money.format(row.revenue || 0)}</td><td>${analyticsShareText(row.revenue_share)}</td><td>${money.format(row.ticket || 0)}</td></tr>`).join("") || `<tr><td colspan="8">Sem vendas Flex no período.</td></tr>`}</tbody></table></div></article>`;
}

async function loadAnalytics() {
  const form = document.querySelector("#analytics-form");
  if (!form || !connectedAccounts().length) {
    state.analyticsError = "Conecte ao menos uma conta oficial do Mercado Livre para usar o Analítico.";
    renderAnalytics();
    return;
  }
  const requestToken = ++state.analyticsRequestToken;
  state.analyticsLoading = true;
  state.analyticsError = "";
  state.analyticsProgress = "Preparando a análise comparativa...";
  const actionId = beginManualAction("Gerando análise comercial", state.analyticsProgress);
  renderAnalytics();
  try {
    const body = {
      period: form.elements.period.value,
      account: form.elements.account.value,
      date_from: form.elements.date_from.value,
      date_to: form.elements.date_to.value,
      comparison_date_from: form.elements.comparison_date_from.value,
      comparison_date_to: form.elements.comparison_date_to.value,
    };
    let job = await api("/api/analytics/query", { method: "POST", manualProgress: false, body: JSON.stringify(body) });
    state.analyticsJobId = job.id || "";
    const reportDeadline = Date.now() + 60 * 60 * 1000; // 1 h; stalls are caught by pollReportJob
    while (["queued", "processing"].includes(job.status)) {
      if (requestToken !== state.analyticsRequestToken) return;
      state.analyticsProgress = job.message || "Consultando as vendas oficiais...";
      updateManualAction(actionId, { message: state.analyticsProgress, progress: Number.isFinite(Number(job.progress)) ? Number(job.progress) : null });
      renderAnalytics();
      await new Promise((resolve) => window.setTimeout(resolve, 1800));
      job = await pollReportJob(`/api/statistics/jobs/${encodeURIComponent(job.id)}`, reportDeadline);
    }
    if (job.status !== "completed" || !job.result) throw new Error(job.message || "A análise não foi concluída.");
    if (requestToken !== state.analyticsRequestToken) return;
    state.analytics = job.result;
    finishManualAction(actionId, "success", "Análise comercial concluída.");
  } catch (error) {
    finishManualAction(actionId, "error", error.message || "Não foi possível gerar a análise.");
    state.analytics = null;
    state.analyticsError = error.message || "Não foi possível gerar a análise.";
    showToast(state.analyticsError, "error");
  } finally {
    if (requestToken === state.analyticsRequestToken) {
      state.analyticsLoading = false;
      state.analyticsProgress = "";
      renderAnalytics();
    }
  }
}

function customerQueryParams() {
  const form = document.querySelector("#customers-filters");
  const params = new URLSearchParams({ page: String(state.customersPage || 1) });
  if (!form) return params;
  ["q", "name", "cpf", "address", "cep", "product", "sku", "account", "date_from", "date_to", "status", "recurring", "document", "min_orders", "min_spent", "sort", "per_page"].forEach((name) => {
    const value = form.elements[name]?.value || "";
    if (value) params.set(name, value);
  });
  return params;
}

async function loadCustomers() {
  if (!canManageUsers() || state.customersLoading) return;
  state.customersLoading = true;
  state.customersError = "";
  renderCustomers();
  try {
    state.customers = await api(`/api/customers?${customerQueryParams()}`);
  } catch (error) {
    state.customersError = error.message || "Não foi possível consultar os clientes.";
  } finally {
    state.customersLoading = false;
    renderCustomers();
  }
}

function updateCustomerSyncFields() {
  const form = document.querySelector("#customers-sync-form");
  if (!form) return;
  form.querySelectorAll("[data-customers-sync-custom]").forEach((node) => {
    node.hidden = form.elements.period.value !== "custom";
  });
}

function renderCustomers() {
  const summary = document.querySelector("#customers-summary");
  const list = document.querySelector("#customers-list");
  const feedback = document.querySelector("#customers-feedback");
  const syncProgress = document.querySelector("#customers-sync-progress");
  const syncForm = document.querySelector("#customers-sync-form");
  const filters = document.querySelector("#customers-filters");
  if (!summary || !list || !feedback || !syncProgress || !syncForm || !filters) return;
  const accountOptions = connectedAccounts().map((account) => `<option value="${escapeAttr(account.id || account.seller_id)}">${escapeText(account.nickname)}</option>`).join("");
  const selectedSync = syncForm.elements.account.value || "all";
  syncForm.elements.account.innerHTML = `<option value="all">Todas as contas</option>${accountOptions}`;
  if ([...syncForm.elements.account.options].some((row) => row.value === selectedSync)) syncForm.elements.account.value = selectedSync;
  updateCustomerSyncFields();
  syncProgress.innerHTML = state.customersSyncing ? `<div class="statistics-loading"><span></span><strong>${escapeText(state.customersSyncProgress || "Importando clientes e compras...")}</strong></div>` : "";
  feedback.innerHTML = state.customersLoading ? `<div class="statistics-loading"><span></span><strong>Consultando banco de clientes...</strong></div>` : state.customersError ? `<div class="notice danger-notice">${escapeText(state.customersError)}</div>` : "";
  if (!state.customers && !state.customersLoading) {
    summary.innerHTML = "";
    list.innerHTML = `<div class="customers-empty"><strong>Banco de clientes ainda não carregado</strong><span>Clique em “Importar clientes” para preservar o histórico disponível no Mercado Livre.</span></div>`;
    window.setTimeout(() => { if (state.route === "clientes" && !state.customers) loadCustomers(); }, 0);
    return;
  }
  const data = state.customers;
  if (!data) return;
  const syncAccounts = Object.values(data.sync?.accounts || {});
  const missingDocuments = syncAccounts.reduce((sum, row) => sum + Number(row.missing_document || 0), 0);
  const missingLocations = syncAccounts.reduce((sum, row) => sum + Number(row.missing_location || 0), 0);
  const reconciliation = syncAccounts.map((row) => row.error
    ? `${escapeText(row.account || "Conta")}: falha — ${escapeText(row.error)}`
    : `${escapeText(row.account || "Conta")}: ${Number(row.orders_seen || 0).toLocaleString("pt-BR")} encontrado(s), ${Number(row.new_orders || 0).toLocaleString("pt-BR")} novo(s), ${Number(row.reprocessed || 0).toLocaleString("pt-BR")} reprocessado(s), ${Number(row.document_updated || 0).toLocaleString("pt-BR")} CPF/CNPJ importado(s), ${Number(row.billing_address_updated || 0).toLocaleString("pt-BR")} endereço(s) fiscal(is)`).join("<br>");
  if (!state.customersLoading && !state.customersError && (missingDocuments || missingLocations)) {
    const issueNames = {
      "billing:sem_billing_info_id": "pedido sem identificador fiscal",
      "billing:resposta_sem_documento": "resposta fiscal sem CPF/CNPJ",
      "billing:resposta_sem_endereco_fiscal": "resposta fiscal sem endereço",
      "billing:acesso_negado": "acesso fiscal negado pela credencial",
      "billing:credencial_sem_autorizacao": "credencial fiscal sem autorização",
      "billing:nao_encontrado": "dados fiscais não encontrados",
      "delivery:sem_shipment_id": "pedido sem código de envio",
      "delivery:resposta_sem_endereco": "resposta logística sem endereço",
      "delivery:acesso_negado": "acesso logístico negado pela credencial",
      "shipment_billing:acesso_negado": "acesso ao CPF do envio negado pela credencial",
      "shipment_billing:resposta_sem_documento": "envio sem CPF/CNPJ na resposta fiscal",
      "buyer_profile:acesso_negado": "acesso ao documento do comprador negado",
      "buyer_profile:resposta_sem_documento": "perfil do comprador sem CPF/CNPJ",
    };
    const issueTotals = {};
    syncAccounts.forEach((row) => Object.entries(row.issues || {}).forEach(([key, value]) => { issueTotals[key] = (issueTotals[key] || 0) + Number(value || 0); }));
    const reasons = Object.entries(issueTotals).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([key, value]) => `${issueNames[key] || key.replaceAll("_", " ")} (${value})`).join("; ");
    feedback.innerHTML = `<div class="notice danger-notice"><strong>Importação parcial:</strong> ${missingDocuments.toLocaleString("pt-BR")} pedido(s) sem documento e ${missingLocations.toLocaleString("pt-BR")} sem endereço fiscal/de entrega completo.${reasons ? ` Motivos identificados: ${escapeText(reasons)}.` : ""} Execute novamente a importação; falhas temporárias serão reconsultadas.${reconciliation ? `<br><small>${reconciliation}</small>` : ""}</div>`;
  } else if (!state.customersLoading && !state.customersError && reconciliation) {
    feedback.innerHTML = `<div class="notice"><strong>Última conciliação com o Mercado Livre</strong><br><small>${reconciliation}</small></div>`;
  }
  const selectedAccount = filters.elements.account.value || "";
  filters.elements.account.innerHTML = `<option value="">Todas as contas</option>${(data.options?.accounts || []).map((name) => `<option value="${escapeAttr(name)}">${escapeText(name)}</option>`).join("")}`;
  filters.elements.account.value = selectedAccount;
  const totals = data.summary || {};
  const recurrence = Number(totals.customers || 0) ? Number(totals.recurring || 0) / Number(totals.customers) * 100 : 0;
  summary.innerHTML = `
    <article><span>Clientes armazenados</span><strong>${Number(totals.customers || 0).toLocaleString("pt-BR")}</strong><small>Persistentes na aplicação</small></article>
    <article class="success"><span>Clientes recorrentes</span><strong>${Number(totals.recurring || 0).toLocaleString("pt-BR")}</strong><small>${recurrence.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% compraram mais de uma vez</small></article>
    <article><span>Compras identificadas</span><strong>${Number(totals.purchases || 0).toLocaleString("pt-BR")}</strong><small>Pedidos válidos consolidados</small></article>
    <article><span>Valor histórico</span><strong>${money.format(totals.revenue || 0)}</strong><small>Soma dos itens não cancelados</small></article>
    <article><span>Com documento</span><strong>${Number(totals.with_document || 0).toLocaleString("pt-BR")}</strong><small>CPF/CNPJ retornado pelo ML</small></article>
    <article><span>Prontos para NF</span><strong>${Number(totals.invoice_ready || 0).toLocaleString("pt-BR")}</strong><small>Com CPF/CNPJ e endereço fiscal</small></article>`;
  const lastSync = document.querySelector("#customers-last-sync");
  if (lastSync) lastSync.textContent = data.sync?.last_sync_at ? `Última importação: ${data.sync.last_sync_at}` : "Ainda não importado";
  const pageInfo = { total: Number(data.total || 0), current: Number(data.page || 1), pages: Number(data.pages || 1), pageSize: Number(data.per_page || 25) };
  list.innerHTML = data.customers?.length ? `${paginationHtml("customersPage", pageInfo)}<div class="customers-grid">${data.customers.map((customer) => `
    <article class="customer-card">
      <div class="customer-card-head"><div class="customer-avatar">${escapeText(String(customer.name || "C").slice(0, 1).toUpperCase())}</div><div><strong>${escapeText(customer.name || "Cliente Mercado Livre")}</strong><span>${escapeText(customer.document_masked || "Documento não disponível")}</span></div><button class="mini-button" type="button" data-customer-detail="${escapeAttr(customer.id)}">Ver cadastro</button></div>
      <div class="customer-card-metrics"><div><span>Compras</span><strong>${Number(customer.purchase_count || 0).toLocaleString("pt-BR")}</strong></div><div><span>Total gasto</span><strong>${money.format(customer.total_spent || 0)}</strong></div><div><span>Itens</span><strong>${Number(customer.items_count || 0).toLocaleString("pt-BR")}</strong></div></div>
      <div class="customer-card-details"><span><b>Última compra:</b> ${customer.last_purchase ? formatDateBR(customer.last_purchase) : "—"}</span><span><b>Contas:</b> ${escapeText((customer.accounts || []).join(", ") || "—")}</span><span><b>SKU mais comprado:</b> ${escapeText(customer.top_sku || "—")}</span><span><b>Localização:</b> ${escapeText([customer.city, customer.state, customer.zip_code].filter(Boolean).join(" · ") || "Não disponível")}</span></div>
    </article>`).join("")}</div>${paginationHtml("customersPage", pageInfo)}` : `<div class="customers-empty"><strong>Nenhum cliente encontrado</strong><span>Ajuste os filtros ou importe um período maior.</span></div>`;
}

async function openCustomerDetail(customerId) {
  const dialog = document.querySelector("#customer-detail-dialog");
  const content = document.querySelector("#customer-detail-content");
  if (!dialog || !content) return;
  content.innerHTML = `<div class="statistics-loading"><span></span><strong>Carregando ficha completa...</strong></div>`;
  dialog.showModal();
  try {
    const result = await api(`/api/customers?customer_id=${encodeURIComponent(customerId)}`);
    const customer = result.customer || {};
    const addressBlock = (title, address) => `<div class="customer-address"><span>${title}</span><strong>${escapeText(address?.formatted || "Não disponibilizado pelo Mercado Livre")}</strong>${address?.comment ? `<small>Complemento: ${escapeText(address.comment)}</small>` : ""}</div>`;
    content.innerHTML = `<div class="customer-detail-head"><div><p class="eyebrow">Ficha transacional</p><h2>${escapeText(customer.name || "Cliente Mercado Livre")}</h2><span>${escapeText(customer.document_type || "Documento")} ${escapeText(customer.document || "não disponibilizado")}</span></div><button class="dialog-close" type="button" data-close-customer-detail aria-label="Fechar">×</button></div>
      <div class="customer-detail-kpis"><div><span>Compras</span><strong>${Number(customer.purchase_count || 0).toLocaleString("pt-BR")}</strong></div><div><span>Total gasto</span><strong>${money.format(customer.total_spent || 0)}</strong></div><div><span>Itens</span><strong>${Number(customer.items_count || 0).toLocaleString("pt-BR")}</strong></div><div><span>Primeira compra</span><strong>${customer.first_purchase ? formatDateBR(customer.first_purchase) : "—"}</strong></div></div>
      <div class="customer-address-grid">${addressBlock("Endereço de entrega mais recente", customer.delivery_address)}${addressBlock("Endereço fiscal", customer.billing_address)}</div>
      <div class="customer-purchases"><h3>Histórico completo de compras</h3><div class="customer-purchase-table"><table><thead><tr><th>Data</th><th>Pedido</th><th>Conta</th><th>Produto</th><th>SKU</th><th>Qtd.</th><th>Unitário</th><th>Total item</th><th>Pago no pedido</th><th>Status</th></tr></thead><tbody>${(customer.purchases || []).map((row) => `<tr class="${row.cancelled ? "cancelled" : ""}"><td>${formatDateBR(row.date)}</td><td>${escapeText(row.order_id)}</td><td>${escapeText(row.account)}</td><td>${escapeText(row.product)}</td><td>${escapeText(row.sku)}</td><td>${Number(row.quantity || 0).toLocaleString("pt-BR")}</td><td>${money.format(row.unit_price || 0)}</td><td>${money.format(row.line_total || 0)}</td><td>${money.format(row.order_total || 0)}</td><td>${escapeText(row.status || "—")}</td></tr>`).join("")}</tbody></table></div></div>`;
  } catch (error) {
    content.innerHTML = `<div class="notice danger-notice">${escapeText(error.message || "Não foi possível carregar o cliente.")}</div><button class="ghost" type="button" data-close-customer-detail>Fechar</button>`;
  }
}

async function syncCustomers() {
  const form = document.querySelector("#customers-sync-form");
  if (!form || state.customersSyncing) return;
  state.customersSyncing = true;
  state.customersSyncProgress = "Preparando importação histórica...";
  renderCustomers();
  try {
    const period = form.elements.period.value;
    const queued = await api("/api/customers/sync", { method: "POST", body: JSON.stringify({ account_ids: form.elements.account.value, days: period === "custom" ? 90 : Number(period), date_from: period === "custom" ? form.elements.date_from.value : "", date_to: period === "custom" ? form.elements.date_to.value : "" }) });
    const result = await waitForAsyncOperation(queued, (message) => { state.customersSyncProgress = message; renderCustomers(); }, 60 * 60 * 1000);
    const found = Number(result.orders_seen || 0);
    const imported = Number(result.imported || 0);
    const existing = Number(result.already_existing || 0);
    const reprocessed = Number(result.reprocessed || 0);
    const piiUpdated = Number(result.pii_updated || 0);
    const documentsUpdated = Number(result.document_updated || 0);
    const missing = Number(result.missing_document || 0) + Number(result.missing_location || 0);
    let message = found === 0
      ? `O Mercado Livre não retornou pedidos para a conta e o período selecionados (${result.date_from || "—"} a ${result.date_to || "—"}).`
      : `${found.toLocaleString("pt-BR")} pedido(s) encontrado(s): ${imported.toLocaleString("pt-BR")} novo(s), ${existing.toLocaleString("pt-BR")} já completo(s), ${reprocessed.toLocaleString("pt-BR")} reprocessado(s), ${documentsUpdated.toLocaleString("pt-BR")} CPF/CNPJ importado(s) e ${piiUpdated.toLocaleString("pt-BR")} cadastro(s) atualizado(s).`;
    if (result.warnings?.length) message += ` ${result.warnings[0]}`;
    showToast(message, found === 0 || missing || result.warnings?.length ? "error" : "success");
    state.customersPage = 1;
    state.customers = null;
    await loadCustomers();
  } catch (error) {
    showToast(error.message || "Não foi possível importar os clientes.", "error");
  } finally {
    state.customersSyncing = false;
    state.customersSyncProgress = "";
    renderCustomers();
  }
}

function renderSummary() {
  const { catalog, alerts, accounts } = state.data;
  const counts = state.data.catalog_counts || {};
  document.querySelector("#winning-count").textContent = counts.winning ?? catalog.filter((item) => item.status === "winning").length;
  document.querySelector("#losing-count").textContent = counts.losing ?? catalog.filter((item) => item.status === "losing").length;
  document.querySelector("#critical-count").textContent = alerts.filter((alert) => !alert.read && alert.severity === "critical").length;
  document.querySelector("#official-count").textContent = accounts.filter((account) => account.official).length;
  const officialLabel = document.querySelector("#official-accounts-label");
  if (officialLabel) officialLabel.textContent = `${accounts.filter((account) => account.official).length} oficiais`;
}

function dashboardComparison(value, label) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) {
    return `<span class="dashboard-comparison neutral">Sem base anterior</span>`;
  }
  const number = Number(value);
  const direction = number > 0 ? "positive" : number < 0 ? "negative" : "neutral";
  const sign = number > 0 ? "+" : "";
  return `<span class="dashboard-comparison ${direction}">${sign}${number.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% ${escapeText(label)}</span>`;
}

function dashboardReputation(item) {
  const power = String(item.power_seller_status || "").toLowerCase();
  const level = String(item.reputation_level || "").toLowerCase();
  const powerLabels = {
    platinum: "MercadoLíder Platinum",
    gold: "MercadoLíder Gold",
    silver: "MercadoLíder",
  };
  const levelLabels = {
    "5_green": "Verde",
    "4_light_green": "Verde claro",
    "3_yellow": "Amarelo",
    "2_orange": "Laranja",
    "1_red": "Vermelho",
  };
  const label = powerLabels[power] || levelLabels[level] || "Reputação a sincronizar";
  const tone = power ? `leader-${power}` : (level.replace(/^\d+_/, "").replaceAll("_", "-") || "pending");
  return `<span class="account-reputation ${escapeAttr(tone)}"><i aria-hidden="true"></i>${escapeText(label)}</span>`;
}

function dashboardPreviousMonth({ available, revenue, orders, revenueChange, ordersChange, pendingAccounts = 0 }) {
  if (!available) {
    const pending = Number(pendingAccounts || 0);
    const suffix = pending > 0 ? ` · ${pending} conta${pending === 1 ? "" : "s"}` : "";
    return `
      <div class="revenue-history pending">
        <span><i class="sync-dot" aria-hidden="true"></i>Mês passado: sincronizando em segundo plano${suffix}</span>
      </div>
    `;
  }
  return `
    <div class="revenue-history">
      <span>Mês passado: <b>${money.format(revenue || 0)}</b> · ${Number(orders || 0).toLocaleString("pt-BR")} pedidos</span>
      <span>${dashboardComparison(revenueChange, "faturamento")}${dashboardComparison(ordersChange, "pedidos")}</span>
    </div>
  `;
}

function dashboardRevenueProjection(currentRevenue, previousRevenue, previousAvailable = true) {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  const elapsedFraction = Math.min(1, Math.max(1 / 31, (now.getTime() - monthStart.getTime()) / (nextMonth.getTime() - monthStart.getTime())));
  const projected = Number(currentRevenue || 0) / elapsedFraction;
  const previous = Number(previousRevenue || 0);
  const change = previousAvailable && previous > 0 ? ((projected - previous) / previous) * 100 : null;
  const tone = change === null ? "neutral" : (change >= 0 ? "positive" : "negative");
  const comparison = change === null
    ? ""
    : ` · <b>${change >= 0 ? "+" : ""}${change.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</b> vs. mês passado`;
  return `<div class="revenue-projection ${tone}">Projeção no fechamento: <b>${money.format(projected)}</b>${comparison}</div>`;
}

function renderDashboardRevenueChart(ops) {
  const host = document.querySelector("[data-revenue-chart]");
  if (!host) return;
  const current = ops.daily_revenue_series?.current || [];
  const previous = ops.daily_revenue_series?.previous || [];
  const known = current.filter((row) => Number.isFinite(row.amount));
  if (known.length < 2) {
    host.innerHTML = `<p class="revenue-chart-empty">O gráfico diário aparece quando as vendas do mês estiverem conciliadas em todas as contas.</p>`;
    return;
  }
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const monthLabel = (offset) => new Date(now.getFullYear(), now.getMonth() + offset, 1).toLocaleString("pt-BR", { month: "long" });
  const values = (rows) => Array.from({ length: daysInMonth }, (_, index) => {
    const value = rows[index]?.amount;
    return Number.isFinite(value) ? value : null;
  });
  const cur = values(current);
  const prev = values(previous);
  const max = Math.max(1, ...cur.filter((value) => value !== null), ...prev.filter((value) => value !== null)) * 1.12;
  const W = 600, H = 150;
  const x = (index) => (daysInMonth === 1 ? 0 : (index / (daysInMonth - 1)) * W);
  const y = (value) => H - (value / max) * H;
  const segments = (list) => {
    const parts = [];
    let part = [];
    list.forEach((value, index) => {
      if (value === null) { if (part.length) parts.push(part); part = []; return; }
      part.push([x(index), y(value)]);
    });
    if (part.length) parts.push(part);
    return parts;
  };
  const smooth = (points) => points.length === 1
    ? `M${points[0][0]},${points[0][1]}h0.1`
    : points.reduce((path, point, index) => {
      if (!index) return `M${point[0].toFixed(1)},${point[1].toFixed(1)}`;
      const p0 = points[index - 2] || points[index - 1], p1 = points[index - 1], p3 = points[index + 1] || point;
      const c1 = [p1[0] + (point[0] - p0[0]) / 6, Math.min(H, p1[1] + (point[1] - p0[1]) / 6)];
      const c2 = [point[0] - (p3[0] - p1[0]) / 6, Math.min(H, point[1] - (p3[1] - p1[1]) / 6)];
      return `${path} C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${point[0].toFixed(1)},${point[1].toFixed(1)}`;
    }, "");
  const currentPaths = segments(cur);
  const area = currentPaths.map((points) => `${smooth(points)} L${points[points.length - 1][0].toFixed(1)},${H} L${points[0][0].toFixed(1)},${H} Z`).join(" ");
  const line = currentPaths.map(smooth).join(" ");
  const prevLine = segments(prev).map(smooth).join(" ");
  const comparable = cur.map((value, index) => (value !== null && prev[index] !== null ? index : -1)).filter((index) => index >= 0);
  const sameCurrent = comparable.reduce((sum, index) => sum + cur[index], 0);
  const samePrevious = comparable.reduce((sum, index) => sum + prev[index], 0);
  const change = comparable.length && samePrevious > 0 ? ((sameCurrent - samePrevious) / samePrevious) * 100 : null;
  const compact = (value) => value >= 1000 ? `R$ ${(value / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : money.format(value);
  const ticks = [1, 8, 15, 22, daysInMonth];
  const lastKnown = cur.reduce((last, value, index) => (value !== null ? index : last), -1);
  host.innerHTML = `
    <div class="revenue-chart-head">
      ${change === null ? "" : `<span class="revenue-chart-delta ${change >= 0 ? "positive" : "negative"}">${change >= 0 ? "▲" : "▼"} ${Math.abs(change).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</span><span>vs. mesmo período de ${escapeText(monthLabel(-1))}</span>`}
      <span class="revenue-chart-legend"><i class="current"></i>${escapeText(monthLabel(0))}<i class="previous"></i>${escapeText(monthLabel(-1))}</span>
    </div>
    <div class="revenue-chart-plot">
      <span class="revenue-chart-scale">${escapeText(compact(max / 1.12))}</span>
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="revenue-chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd60a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd60a" stop-opacity="0"/></linearGradient></defs>
        <line class="grid" x1="0" x2="${W}" y1="${(H / 3).toFixed(1)}" y2="${(H / 3).toFixed(1)}"/><line class="grid" x1="0" x2="${W}" y1="${((2 * H) / 3).toFixed(1)}" y2="${((2 * H) / 3).toFixed(1)}"/>
        <path class="previous" d="${prevLine}"/>
        <path class="area" d="${area}" fill="url(#revenue-chart-fill)"/>
        <path class="line" d="${line}"/>
      </svg>
      ${lastKnown >= 0 ? `<span class="revenue-chart-last" style="left:${((x(lastKnown) / W) * 100).toFixed(2)}%;top:${((y(cur[lastKnown]) / H) * 100).toFixed(2)}%"></span>` : ""}
      <span class="revenue-chart-cursor" hidden></span>
      <div class="revenue-chart-tip" role="status" hidden></div>
    </div>
    <div class="revenue-chart-axis">${ticks.map((day) => `<span style="left:${((x(day - 1) / W) * 100).toFixed(2)}%">${day}</span>`).join("")}</div>`;
  const plot = host.querySelector(".revenue-chart-plot");
  const tip = host.querySelector(".revenue-chart-tip");
  const cursor = host.querySelector(".revenue-chart-cursor");
  const show = (event) => {
    const rect = plot.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const index = Math.round(ratio * (daysInMonth - 1));
    const left = (x(index) / W) * 100;
    const line = (label, value) => `<span>${escapeText(`${index + 1} de ${label}`)}</span><b>${value === null ? "Sem conciliação" : money.format(value)}</b>`;
    tip.innerHTML = `${line(monthLabel(0), cur[index])}${line(monthLabel(-1), prev[index])}`;
    tip.style.left = `${Math.min(82, Math.max(18, left))}%`;
    cursor.style.left = `${left}%`;
    tip.hidden = false;
    cursor.hidden = false;
  };
  const hide = () => { tip.hidden = true; cursor.hidden = true; };
  plot.addEventListener("pointermove", show);
  plot.addEventListener("pointerdown", show);
  plot.addEventListener("pointerleave", hide);
}

function adTitleEditState(item) {
  if (!item?.official_source) return { allowed: false, reason: "Disponível apenas para anúncios de contas oficiais." };
  if (isCatalogItem(item)) return { allowed: false, reason: "O título de anúncios de catálogo é definido pelo Mercado Livre." };
  if (item.family_name) return { allowed: false, reason: "No novo modelo de produto, o título é calculado pelo Mercado Livre." };
  if (Number(item.sold_quantity || 0) > 0) return { allowed: false, reason: "O Mercado Livre bloqueia a alteração após a primeira venda." };
  if (normalizedMlStatus(item.meli_status) !== "active") return { allowed: false, reason: "Ative o anúncio antes de alterar o título." };
  return { allowed: true, reason: "Alterar o título oficial no Mercado Livre." };
}

// The server keeps the latest RECENT_SALES_PER_ACCOUNT sales of each store.
const RECENT_SALES_PER_ACCOUNT = 80;
// The date Mercado Livre's sales screen shows: payment approval when known,
// otherwise order creation. Totals and analytics are not affected.
function saleDisplayDate(sale) {
  return sale?.approved_at || sale?.date || "";
}

function saleTimestamp(sale) {
  const time = Date.parse(saleDisplayDate(sale));
  return Number.isFinite(time) ? time : 0;
}
function dashboardSalesRows(sales, account) {
  const rows = sales
    .filter((sale) => account === "all" || sale.account === account)
    .slice()
    .sort((a, b) => saleTimestamp(b) - saleTimestamp(a) || String(b.order_id || "").localeCompare(String(a.order_id || "")));
  if (account !== "all") return rows;
  // A busy store's history stops at its 80th sale; below that point other
  // stores would look out of order, so the combined list ends there.
  const perAccount = {};
  for (const sale of rows) (perAccount[sale.account] ||= []).push(saleTimestamp(sale));
  const cutoff = Math.max(0, ...Object.values(perAccount).filter((times) => times.length >= RECENT_SALES_PER_ACCOUNT).map((times) => Math.min(...times)));
  return cutoff ? rows.filter((sale) => saleTimestamp(sale) >= cutoff) : rows;
}

function renderDashboard() {
  const ops = state.data.operations || {};
  const stockRows = dashboardStockRows(ops.attention_stock || []);
  renderDashboardAccountFilters();
  document.querySelector("#dashboard-revenue").innerHTML = `
    <article class="revenue-total revenue-hero">
      <span>Faturamento real · ${escapeText(new Date().toLocaleString("pt-BR", { month: "long" }))}</span>
      <strong>${money.format(ops.total_monthly_revenue || 0)}</strong>
      <small title="${escapeAttr(ops.revenue_calculation_basis || "Pedidos oficiais conciliados")}">${Number(ops.total_monthly_orders || 0).toLocaleString("pt-BR")} pedidos oficiais faturáveis no mês atual</small>
      <div class="revenue-chart" data-revenue-chart></div>
      <div class="revenue-today">
        <span>Hoje · todas as contas${ops.daily_revenue?.complete ? '' : ' · parcial'}</span>
        <b>${ops.daily_revenue ? money.format(ops.daily_revenue.amount) : 'Aguardando sincronização'}</b>
        <small>${Number(ops.daily_revenue?.orders || 0).toLocaleString('pt-BR')} pedidos${ops.daily_revenue?.updated_at ? ` · atualizado ${formatDateBR(ops.daily_revenue.updated_at)}` : ''}</small>
        ${ops.daily_revenue?.pending_accounts?.length ? `<small>Aguardando: ${escapeText(ops.daily_revenue.pending_accounts.join(', '))}</small>` : ''}
      </div>

      ${dashboardPreviousMonth({
        available: ops.previous_month_complete !== false,
        revenue: ops.previous_total_monthly_revenue,
        orders: ops.previous_total_monthly_orders,
        revenueChange: ops.total_revenue_change_percent,
        ordersChange: ops.total_orders_change_percent,
        pendingAccounts: ops.previous_month_pending_accounts,
      })}
      ${dashboardRevenueProjection(ops.total_monthly_revenue, ops.previous_total_monthly_revenue, ops.previous_month_complete !== false)}
    </article>
    ${(ops.revenue || []).map((item) => `
      <article class="revenue-account">
        <div class="revenue-account-heading"><strong>${escapeText(item.account)}</strong>${dashboardReputation(item)}</div>
        <span>${money.format(item.monthly_revenue || 0)}</span>
        <small title="${escapeAttr(ops.revenue_calculation_basis || "Pedidos oficiais conciliados")}">${Number(item.orders_count || 0).toLocaleString("pt-BR")} pedidos faturáveis${item.updated_at ? ` · atualizado ${formatDateBR(item.updated_at)}` : ""}</small>
        ${dashboardPreviousMonth({
          available: item.previous_month_available !== false,
          revenue: item.previous_month_revenue,
          orders: item.previous_orders_count,
          revenueChange: item.revenue_change_percent,
          ordersChange: item.orders_change_percent,
        })}
        ${dashboardRevenueProjection(item.monthly_revenue, item.previous_month_revenue, item.previous_month_available !== false)}
        ${Number(ops.total_monthly_revenue) > 0 ? `<div class="revenue-share" title="Participação da conta no faturamento real do mês"><span style="width:${Math.max(0, Math.min(100, Number(item.monthly_revenue || 0) / Number(ops.total_monthly_revenue) * 100)).toFixed(1)}%"></span><small>${(Number(item.monthly_revenue || 0) / Number(ops.total_monthly_revenue) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% do total</small></div>` : ""}
      </article>
    `).join("")}
  `;
  renderDashboardRevenueChart(ops);

  const stockPage = paginate(stockRows, state.dashboardStockPage, 5);
  state.dashboardStockPage = stockPage.current;
  document.querySelector("#dashboard-stock").innerHTML = opsRows(stockPage.items, "Sem produtos sem estoque neste período.", "danger") + paginationHtml("dashboardStockPage", stockPage);
  const catalogPage = paginate(ops.attention_catalog || [], state.dashboardCatalogPage, 5);
  state.dashboardCatalogPage = catalogPage.current;
  document.querySelector("#dashboard-catalog-loss").innerHTML = opsRows(catalogPage.items, "Sem perdas de catálogo detectadas.", "danger") + paginationHtml("dashboardCatalogPage", catalogPage);
  document.querySelector("#dashboard-claims").innerHTML = (ops.claims || []).map((item) => `
    <details class="ops-item claim-card">
      <summary>
        <strong>${item.account}</strong>
        <span>${Number(item.open || 0)} abertas · ${Number(item.mediations || 0)} em mediação</span>
      </summary>
      <div class="chip-row">${copyChip("Conta", item.account)}${copyChip("Abertas", item.open)}${copyChip("Mediação", item.mediations)}${copyChip("Data", formatDateBR(item.updated_at))}</div>
      <div class="claim-detail-list">
        ${(item.details || []).length ? item.details.map((claim) => `
          <article class="claim-detail">
            <strong>${claim.subject || claim.title || "Reclamação"}</strong>
            <p>${claim.description || claim.reason || "Detalhe ainda não sincronizado pela API."}</p>
            <div class="chip-row">${copyChip("ID", claim.id || "-")}${copyChip("Status", claim.status || "-")}${copyChip("Data", formatDateBR(claim.created_at || item.updated_at))}</div>
          </article>
        `).join("") : `<div class="notice">${escapeText(item.sync_status || "Nenhuma reclamação detalhada sincronizada para esta conta.")}</div>`}
      </div>
    </details>
  `).join("") || `<div class="notice">Nenhuma reclamação ativa sincronizada.</div>`;
  const shipmentRows = (ops.pending_shipments || []).filter((item) => state.dashboardShipmentAccount === "all" || item.account === state.dashboardShipmentAccount);
  const shipmentPage = paginate(shipmentRows, state.dashboardShipmentPage, 5);
  state.dashboardShipmentPage = shipmentPage.current;
  document.querySelector("#dashboard-shipments").innerHTML = shipmentPage.items.map((item) => `
    <article class="ops-item">
      <strong>${item.account}</strong>
      <p>${escapeText(orderLabel(item))} · ${item.buyer}</p>
      <div class="chip-row">${copyChip("Conta", item.account)}${copyChip("Envio", item.shipment_id || "-")}${copyChip("Limite", formatDateBR(item.deadline))}${copyChip("Falta", timeLeftBR(item.deadline, item.time_left))}</div>
      ${item.sync_status ? `<small>${escapeText(item.sync_status)}</small>` : ""}
    </article>
  `).join("") + paginationHtml("dashboardShipmentPage", shipmentPage) || `<div class="notice">Nenhum envio pendente sincronizado.</div>`;

  const salesRows = dashboardSalesRows(state.data.recent_sales || [], state.dashboardSalesAccount);
  const salesPage = paginate(salesRows, state.dashboardSalesPage, 5);
  state.dashboardSalesPage = salesPage.current;
  document.querySelector("#dashboard-sales").innerHTML = salesPage.items.map((sale) => `
    <article class="sale-item">
      ${sale.thumbnail ? `<img class="sale-thumb" src="${sale.thumbnail}" alt="${escapeAttr(sale.product || sale.item_id)}" loading="lazy" />` : `<span class="sale-thumb sale-thumb-empty"></span>`}
      <div>
        <strong>${escapeText(sale.product || "Produto vendido")}</strong>
        <div class="chip-row">
          ${copyChip("Conta", sale.account || "-")}
          ${copyChip("MLB", sale.item_id || "-")}
          ${copyChip("SKU", sale.sku || "-")}
          ${copyChip("Qtd.", sale.quantity || 1)}
          ${copyChip("Canal", sale.channel || "Mercado Livre")}
          ${sale.pack_id && String(sale.pack_id) !== String(sale.order_id) ? copyChip("Carrinho", sale.pack_id) : ""}
          ${copyChip("Data", formatDateBR(saleDisplayDate(sale) || "-"))}
        </div>
      </div>
      <div class="sale-total">
        <span>Valor vendido</span>
        <strong>${money.format(sale.total || 0)}</strong>
        <small>${escapeText(orderLabel(sale))}</small>
      </div>
    </article>
  `).join("") + paginationHtml("dashboardSalesPage", salesPage) || `<div class="notice">Nenhuma venda recente sincronizada. Sincronize uma conta oficial com permissão de vendas/pedidos para preencher este bloco.</div>`;

  const topSkuPage = paginate(ops.top_skus_today || [], state.dashboardTopSkuPage, 5);
  state.dashboardTopSkuPage = topSkuPage.current;
  const topSkuMaxUnits = Math.max(1, ...(ops.top_skus_today || []).map((item) => Number(item.units || 0)));
  document.querySelector("#dashboard-top-skus").innerHTML = topSkuPage.items.map((item, index) => `
    <article class="sale-item top-sku-item">
      <span class="sku-rank">${topSkuPage.start + index + 1}</span>
      ${item.thumbnail ? `<img class="sale-thumb" src="${item.thumbnail}" alt="${escapeAttr(item.product || item.sku)}" loading="lazy" />` : `<span class="sale-thumb sale-thumb-empty"></span>`}
      <div>
        <strong>${escapeText(item.product || item.sku || "SKU vendido")}</strong>
        <div class="chip-row">${copyChip((item.accounts || []).length > 1 ? "Contas" : "Conta", (item.accounts || []).join(", ") || item.account || "-")}${copyChip("SKU", item.sku || "-")}${copyChip((item.item_ids || []).length > 1 ? "Anúncios" : "MLB", (item.item_ids || []).join(", ") || item.item_id || "-")}</div>
        <span class="sku-units-bar" aria-hidden="true"><i style="width:${Math.max(4, Math.min(100, (Number(item.units || 0) / topSkuMaxUnits) * 100)).toFixed(1)}%"></i></span>
      </div>
      <div class="sale-total"><span>Unidades vendidas</span><strong>${Number(item.units || 0)}<em> un.</em></strong><small>${money.format(item.revenue || 0)}</small></div>
    </article>
  `).join("") + paginationHtml("dashboardTopSkuPage", topSkuPage) || `<div class="notice">Nenhum SKU vendido hoje foi sincronizado.</div>`;

  document.querySelector("#dashboard-metrics").innerHTML = renderReputationMetrics(state.data.metrics || []);

}

function renderDashboardAccountFilters() {
  const accounts = [...new Set((state.data.accounts || []).filter((account) => account.official).map((account) => account.nickname).filter(Boolean))];
  const fill = (selector, selected) => {
    const select = document.querySelector(selector);
    if (!select) return;
    select.innerHTML = `<option value="all">Todas as contas</option>${accounts.map((account) => `<option value="${escapeAttr(account)}" ${selected === account ? "selected" : ""}>${escapeText(account)}</option>`).join("")}`;
  };
  fill("#dashboard-shipment-account", state.dashboardShipmentAccount);
  fill("#dashboard-sales-account", state.dashboardSalesAccount);
  fill("#dashboard-stock-account", state.dashboardStockAccount || "all");
}

function dashboardStockRows(rows) {
  rows = filterByStockPeriod(rows).filter(row => !state.dashboardStockAccount || state.dashboardStockAccount === 'all' || row.account === state.dashboardStockAccount);
  if (state.dashboardStockAccount && state.dashboardStockAccount !== 'all') return rows;
  const seen = new Set();
  return rows.filter(row => {const key = row.sku && row.sku !== '-' ? row.sku.trim().toUpperCase() : row.id; if(seen.has(key))return false;seen.add(key);return true;}).map(row=>({...row, grouped:true}));
}
function filterByStockPeriod(rows) {
  return rows.filter((item) => isDateInPeriod(item.occurred_at, state.stockPeriod, state.stockCustomDate, state.stockCustomEndDate));
}

function isDateInPeriod(value, period, customDate, customEndDate = "") {
  const today = new Date();
  const target = customDate ? new Date(`${customDate}T00:00:00`) : today;
  const date = new Date((value || "").replace(" ", "T"));
  if (Number.isNaN(date.getTime())) return period === "week";
  if (period === "today") return localDateKey(date) === localDateKey(today);
  if (period === "yesterday") {
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    return localDateKey(date) === localDateKey(yesterday);
  }
  if (period === "custom") {
    const end = customEndDate ? new Date(`${customEndDate}T23:59:59.999`) : new Date(`${customDate}T23:59:59.999`);
    return date >= target && date <= end;
  }
  const weekAgo = new Date(today);
  weekAgo.setDate(today.getDate() - 7);
  return date >= weekAgo && date <= today;
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function opsRows(rows, empty, tone = "") {
  return rows
    .map((item) => `
      <article class="ops-item ${tone}">
        <div class="ops-media-row">
          ${item.thumbnail ? `<img src="${item.thumbnail}" alt="${escapeAttr(item.title || item.id)}" loading="lazy" />` : ""}
          <div>
            <strong>${item.title}</strong>
            <div class="chip-row">
              ${item.grouped ? "" : copyChip("Loja", item.account)}
              ${item.grouped ? "" : copyChip("MLB", item.id)}
              ${copyChip("SKU", item.sku || "-")}
              ${copyChip("Data", formatDateBR(item.occurred_at))}
            </div>
          </div>
        </div>
      </article>
    `)
    .join("") || `<div class="notice">${empty}</div>`;
}

function normalizedSkuKey(value) {
  return String(value || "").trim().toUpperCase();
}

function itemCommercialValues(item) {
  const sku = normalizedSkuKey(item?.sku);
  const costRecord = state.data?.sku_costs?.[sku];
  const cost = costRecord && costRecord.cost !== null && costRecord.cost !== undefined
    ? Number(costRecord.cost)
    : null;
  const feeKnown = item?.sale_fee_status === "ok"
    && item?.sale_fee_amount !== null
    && item?.sale_fee_amount !== undefined;
  const price = Math.max(0, Number(item?.price) || 0);
  const shipping = Math.max(0, Number(item?.shipping_cost) || 0);
  const fee = feeKnown ? Math.max(0, Number(item?.sale_fee_amount) || 0) : null;
  const net = feeKnown ? Math.max(0, price - fee - shipping) : null;
  const profit = cost !== null && net !== null ? net - cost : null;
  const profitPercentage = profit !== null && net > 0 ? (profit / net) * 100 : null;
  const lastSale = state.data?.sku_last_sales?.[sku] || {};
  return {
    sku,
    cost,
    fee,
    shipping,
    net,
    profit,
    profitPercentage,
    profitStatus: profit === null ? "missing" : profit >= 0 ? "profit" : "loss",
    lastSale,
  };
}

function profitSimulationValues(item, candidatePrice) {
  const current = itemCommercialValues(item);
  const currentPrice = Math.max(0, Number(item?.price) || 0);
  const price = Math.max(0, Number(candidatePrice) || 0);
  const feeRate = current.fee !== null && currentPrice > 0
    ? current.fee / currentPrice
    : null;
  const fee = feeRate === null ? null : Math.round(price * feeRate * 100) / 100;
  const net = fee === null ? null : Math.max(0, Math.round((price - fee - current.shipping) * 100) / 100);
  const profit = net !== null && current.cost !== null
    ? Math.round((net - current.cost) * 100) / 100
    : null;
  const profitPercentage = profit !== null && net > 0
    ? (profit / net) * 100
    : null;
  return {
    ...current,
    currentPrice,
    price,
    feeRate,
    fee,
    net,
    profit,
    profitPercentage,
    profitStatus: profit === null ? "missing" : profit >= 0 ? "profit" : "loss",
  };
}

function priceForDesiredProfitMargin(item, desiredPercentage) {
  const current = profitSimulationValues(item, item?.price);
  const margin = Number(desiredPercentage) / 100;
  if (current.cost === null || current.feeRate === null || margin < 0 || margin >= 1 || current.feeRate >= 1) {
    return null;
  }
  const requiredNet = current.cost / (1 - margin);
  return Math.ceil(((requiredNet + current.shipping) / (1 - current.feeRate)) * 100) / 100;
}

function costLabel(item) {
  const value = itemCommercialValues(item).cost;
  return value === null ? "Sem custo cadastrado" : money.format(value);
}

function profitLabel(item) {
  const commercial = itemCommercialValues(item);
  if (commercial.cost === null) return "Sem custo cadastrado";
  if (commercial.net === null) return "Aguardando tarifa";
  return money.format(commercial.profit);
}

function profitFact(item) {
  const commercial = itemCommercialValues(item);
  const tone = commercial.profitStatus === "profit" ? "profit-positive"
    : commercial.profitStatus === "loss" ? "profit-negative" : "profit-missing";
  const margin = commercial.profitPercentage === null
    ? ""
    : `<em>${commercial.profitPercentage >= 0 ? "+" : ""}${commercial.profitPercentage.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%</em>`;
  const label = `${profitLabel(item)}${commercial.profitPercentage === null ? "" : ` (${commercial.profitPercentage >= 0 ? "+" : ""}${commercial.profitPercentage.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%)`}`;
  return `<button class="fact copy-neon ${tone}" type="button" data-copy="${escapeAttr(label)}" title="Copiar lucro ou prejuízo"><small>Lucro / prejuízo</small><strong>${profitLabel(item)}</strong>${margin}${copyIcon()}</button>`;
}

function scheduleForItem(item) {
  return (state.data?.price_schedules || []).find(
    (row) => !row.deleted && row.item_id === item.id && row.account_id === item.account_id
  ) || null;
}

function priceScheduleHtml(item) {
  const schedule = scheduleForItem(item);
  if (!schedule) return "";
  const weekdayLabels = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];
  const recurrence = schedule.mode === "weekly"
    ? (schedule.weekdays || []).map((day) => weekdayLabels[Number(day)]).filter(Boolean).join(", ")
    : formatDateBR(schedule.start_date);
  const tone = schedule.active ? "active" : schedule.status === "retry" ? "error" : "scheduled";
  const restoredConfirmation = !schedule.active && schedule.restoration_confirmed_at
    ? `<em>Preço padrão restaurado e confirmado em ${formatDateBR(schedule.restoration_confirmed_at)}</em>`
    : !schedule.active && schedule.status === "completed"
      ? `<em>Preço padrão restaurado</em>`
    : "";
  return `<div class="price-schedule-status ${tone}">
    <div><small>${schedule.active ? "Preço agendado ativo" : "Agendamento de preço"}</small>
      <strong>${money.format(schedule.scheduled_price || 0)}</strong>
      <span>${escapeText(recurrence)} · ${escapeText(schedule.start_time)} até ${escapeText(schedule.end_time)} · padrão ${money.format(schedule.base_price || 0)}</span>
      ${schedule.active && schedule.active_until ? `<em data-schedule-countdown="${escapeAttr(schedule.active_until)}"></em>` : restoredConfirmation}
      ${schedule.last_error ? `<em class="schedule-error">${escapeText(schedule.last_error)}</em>` : ""}
    </div>
    <div>
      <button class="mini-button" type="button" data-schedule-price="${item.id}">Editar</button>
      <button class="mini-button" type="button" data-schedule-state="${schedule.id}">${schedule.enabled ? "Desativar" : "Ativar"}</button>
      <button class="icon-button danger-button" type="button" data-delete-schedule="${schedule.id}" title="Excluir agendamento">×</button>
    </div>
  </div>`;
}

let priceScheduleRefreshPromise = null;
let lastPriceScheduleRefreshAt = 0;

function renderListingRouteStable() {
  const route = state.route;
  if (!["anuncios", "catalogo"].includes(route)) return;
  const list = document.querySelector(route === "anuncios" ? "#ads-list" : "#catalog-list");
  const fallbackY = window.scrollY;
  const anchor = [...(list?.querySelectorAll("[data-listing-id]") || [])]
    .find((node) => node.getBoundingClientRect().bottom > 80);
  const anchorId = anchor?.dataset.listingId || "";
  const anchorTop = anchor?.getBoundingClientRect().top;
  if (route === "anuncios") renderAds();
  else renderCatalog();
  window.requestAnimationFrame(() => {
    if (state.route !== route) return;
    const currentList = document.querySelector(route === "anuncios" ? "#ads-list" : "#catalog-list");
    const replacement = anchorId
      ? [...(currentList?.querySelectorAll("[data-listing-id]") || [])].find((node) => node.dataset.listingId === anchorId)
      : null;
    if (replacement && Number.isFinite(anchorTop)) {
      window.scrollBy({ top: replacement.getBoundingClientRect().top - anchorTop, behavior: "auto" });
    } else {
      window.scrollTo({ top: fallbackY, behavior: "auto" });
    }
  });
}

function captureListingAnchor(list) {
  if (!list) return null;
  const focused = document.activeElement?.closest?.("[data-listing-id]");
  const anchor = focused && list.contains(focused)
    ? focused
    : [...list.querySelectorAll("[data-listing-id]")].find((node) => node.getBoundingClientRect().bottom > 80);
  return anchor
    ? { id: anchor.dataset.listingId || "", top: anchor.getBoundingClientRect().top }
    : { id: "", scrollY: window.scrollY };
}

function restoreListingAnchor(list, anchor) {
  if (!list || !anchor) return;
  window.requestAnimationFrame(() => {
    const replacement = anchor.id
      ? [...list.querySelectorAll("[data-listing-id]")].find((node) => node.dataset.listingId === anchor.id)
      : null;
    if (replacement && Number.isFinite(anchor.top)) {
      window.scrollBy({ top: replacement.getBoundingClientRect().top - anchor.top, behavior: "auto" });
    } else if (Number.isFinite(anchor.scrollY)) {
      window.scrollTo({ top: anchor.scrollY, behavior: "auto" });
    }
  });
}

function refreshListingOnlyWhenAtTop() {
  if (window.scrollY > 120) return;
  const active = document.activeElement;
  if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return;
  renderListingRouteStable();
}

async function refreshExpiredPriceSchedules() {
  const now = Date.now();
  if (priceScheduleRefreshPromise || now - lastPriceScheduleRefreshAt < 3000) return;
  lastPriceScheduleRefreshAt = now;
  priceScheduleRefreshPromise = (async () => {
    try {
      const dashboard = await api("/api/dashboard");
      if (!state.data) return;
      state.data.price_schedules = dashboard.price_schedules || state.data.price_schedules || [];
      for (const schedule of state.data.price_schedules) {
        if (!schedule.active && schedule.restored_price !== null && schedule.restored_price !== undefined) {
          const item = (state.data.catalog || []).find(
            (row) => row.id === schedule.item_id && row.account_id === schedule.account_id
          );
          if (item) item.price = Number(schedule.restored_price);
        }
      }
      refreshListingOnlyWhenAtTop();
    } catch (_) {
      // A próxima rodada confirma o estado sem interromper o uso da aplicação.
    } finally {
      priceScheduleRefreshPromise = null;
    }
  })();
}

function updateScheduleCountdowns() {
  document.querySelectorAll("[data-schedule-countdown]").forEach((node) => {
    const remaining = Math.max(0, new Date(node.dataset.scheduleCountdown).getTime() - Date.now());
    const seconds = Math.floor(remaining / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const rest = seconds % 60;
    node.textContent = remaining > 0
      ? `Preço padrão volta em ${hours}h ${String(minutes).padStart(2, "0")}min ${String(rest).padStart(2, "0")}s`
      : "Confirmando restauração no Mercado Livre...";
    if (remaining <= 0) refreshExpiredPriceSchedules();
  });
}

function catalogLastSaleDate(item) {
  const value = itemCommercialValues(item).lastSale?.date;
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function catalogMatchesSalesFilter(item) {
  if (state.catalogSales === "all") return true;
  const lastSale = catalogLastSaleDate(item);
  if (state.catalogSales === "never") return !lastSale;
  if (state.catalogSales === "inactive") {
    if (!lastSale) return true;
    const days = Math.max(1, Number(state.catalogNoSaleDays) || 30);
    const threshold = new Date();
    threshold.setHours(0, 0, 0, 0);
    threshold.setDate(threshold.getDate() - days);
    return lastSale < threshold;
  }
  return true;
}

function updateCatalogSalesFilterFields() {
  const field = document.querySelector("#catalog-no-sale-days-field");
  if (field) field.hidden = state.catalogSales !== "inactive";
}

function renderCosts() {
  const list = document.querySelector("#costs-list");
  if (!list || !state.data) return;
  if (!state.catalogLoaded) {
    list.innerHTML = `<div class="notice">Carregando os SKUs das contas conectadas...</div>`;
    loadCatalogInBackground();
    return;
  }
  const grouped = new Map();
  for (const item of state.data.catalog || []) {
    const sku = normalizedSkuKey(item.sku);
    if (!sku || sku === "-") continue;
    if (!grouped.has(sku)) {
      grouped.set(sku, {
        sku,
        title: item.title || "",
        thumbnail: item.thumbnail || "",
        accounts: new Set(),
        listings: 0,
        activeListings: 0,
        stock: 0,
      });
    }
    const row = grouped.get(sku);
    if (!row.thumbnail && item.thumbnail) row.thumbnail = item.thumbnail;
    if (item.account) row.accounts.add(item.account);
    row.listings += 1;
    if (String(item.meli_status || item.status || "").toLowerCase() === "active") row.activeListings += 1;
    row.stock += Math.max(0, Number(item.stock) || 0);
  }
  const term = state.costsSearch.trim().toLowerCase();
  const costs = state.data.sku_costs || {};
  const rows = [...grouped.values()]
    .filter((row) => !term || `${row.sku} ${row.title}`.toLowerCase().includes(term))
    .filter((row) => state.costsStatus === "all"
      || (state.costsStatus === "active" ? row.activeListings > 0 : row.activeListings === 0))
    .filter((row) => state.costsRegistration === "all"
      || (state.costsRegistration === "configured"
        ? costs[row.sku]?.cost !== undefined
        : costs[row.sku]?.cost === undefined))
    .sort((a, b) => a.sku.localeCompare(b.sku, "pt-BR"));
  const configured = rows.filter((row) => costs[row.sku]?.cost !== undefined).length;
  const summary = document.querySelector("#costs-summary");
  if (summary) summary.innerHTML = `
    <div><span>SKUs encontrados</span><strong>${rows.length.toLocaleString("pt-BR")}</strong></div>
    <div class="inventory-value"><span>Com custo cadastrado</span><strong>${configured.toLocaleString("pt-BR")}</strong></div>
    <div class="profit-negative"><span>Sem custo cadastrado</span><strong>${Math.max(0, rows.length - configured).toLocaleString("pt-BR")}</strong></div>
  `;
  const pageInfo = paginate(rows, state.costsPage, state.costsPageSize);
  state.costsPage = pageInfo.current;
  list.innerHTML = rows.length ? `${paginationHtml("costsPage", pageInfo)}
    ${pageInfo.items.map((row) => {
      const record = costs[row.sku] || {};
      const history = Array.isArray(record.history) ? [...record.history].reverse() : [];
      return `
        <article class="cost-item" data-cost-row="${escapeAttr(row.sku)}">
          ${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="${escapeAttr(row.title || row.sku)}" loading="lazy" />` : `<span class="cost-thumb-empty">${escapeText(row.sku.slice(0, 2))}</span>`}
          <div class="cost-product"><strong>${escapeText(row.sku)}</strong><span>${escapeText(row.title || "Produto sem título")}</span><small>${row.accounts.size} conta(s) · ${row.activeListings} ativo(s) de ${row.listings} anúncio(s) · estoque ${row.stock}</small></div>
          <label>Custo unitário <span class="money-field"><input type="text" inputmode="decimal" data-cost-value="${escapeAttr(row.sku)}" value="${escapeAttr(formatCostInput(record.cost))}" placeholder="0,00" enterkeyhint="done" /></span></label>
          <div class="cost-actions">
            <button class="mini-button success-button" type="button" data-save-cost="${escapeAttr(row.sku)}">Salvar</button>
            <button class="mini-button danger-button" type="button" data-delete-cost="${escapeAttr(row.sku)}" ${record.cost === undefined ? "disabled" : ""}>Remover</button>
          </div>
          <details class="cost-history">
            <summary>Histórico de custos <span>${history.length.toLocaleString("pt-BR")}</span></summary>
            <div class="cost-history-list">
              ${history.length ? history.map((entry) => {
                const action = entry.action === "removed" ? "Custo removido" : entry.action === "created" ? "Custo cadastrado" : "Custo alterado";
                const before = entry.old_cost == null ? "Sem custo" : money.format(entry.old_cost);
                const after = entry.new_cost == null ? "Sem custo" : money.format(entry.new_cost);
                return `<div><strong>${action}</strong><span>${before} → ${after}</span><small>${escapeText(entry.changed_by || "Usuário")} · ${formatDateBR(entry.changed_at)}</small></div>`;
              }).join("") : `<div class="notice">O histórico será registrado a partir da próxima alteração deste SKU.</div>`}
            </div>
          </details>
        </article>`;
    }).join("")}
    ${paginationHtml("costsPage", pageInfo)}` : `<div class="notice">Nenhum SKU encontrado com essa pesquisa.</div>`;
}

function purchaseRequestFromForm() {
  const form = document.querySelector("#purchase-analysis-form");
  if (!form) return {};
  return {
    account: form.elements.account.value,
    brand: form.elements.brand.value,
    product: form.elements.product.value,
    sku: form.elements.sku.value,
    ml_status: form.elements.ml_status.value,
    abc_basis: form.elements.abc_basis.value,
    lead_time_days: form.elements.lead_time_days.value,
    review_days: form.elements.review_days.value,
    service_level: form.elements.service_level.value,
    desired_margin: form.elements.desired_margin.value,
    ...statisticsDateRange(form),
  };
}

function updatePurchasePeriodFields() {
  const form = document.querySelector("#purchase-analysis-form");
  if (!form) return;
  form.querySelectorAll("[data-purchase-custom]").forEach((node) => {
    node.hidden = form.elements.period.value !== "custom";
  });
}

function purchaseDecisionTone(decision) {
  if (["Compra prioritária", "Comprar"].includes(decision)) return "purchase-positive";
  if (decision === "Não recomendado") return "purchase-negative";
  return "purchase-warning";
}

function purchaseRecommendationText(row) {
  const reasons = [];
  if (Number(row.suggested_reorder || 0) > 0) reasons.push(`reposição sugerida de ${Number(row.suggested_reorder).toLocaleString("pt-BR")} unidade(s)`);
  if (row.stock_status) reasons.push(String(row.stock_status).toLowerCase());
  if (row.abc_class === "A") reasons.push("alta contribuição econômica (curva A)");
  if (row.xyz_class === "Z") reasons.push("demanda irregular, exigindo cautela no lote");
  if (row.profit_percentage != null && Number(row.profit_percentage) < 0) reasons.push("resultado negativo no período");
  if (row.confidence === "Baixa") reasons.push("amostra pequena ou dados financeiros incompletos");
  return reasons.length ? reasons.join("; ") : "sem evidência suficiente para recomendar aumento de estoque";
}

function purchaseReferenceForSku(rawSku) {
  const sku = normalizedSkuKey(rawSku);
  if (!sku || sku === "-") return null;
  const analyzed = (state.purchaseAnalysis?.rows || []).find((row) => normalizedSkuKey(row.sku) === sku);
  const skuListings = (state.data?.catalog || []).filter(item => normalizedSkuKey(item.sku) === sku);
  const listings = skuListings.filter(item => item.listing_type_id === "gold_special");
  const listing = listings.sort((a, b) =>
    Number(b.sale_fee_status === "ok") - Number(a.sale_fee_status === "ok") ||
    Number(normalizedMlStatus(b.meli_status) === "active") - Number(normalizedMlStatus(a.meli_status) === "active"))[0];
  if (!skuListings.length && !analyzed) return null;
  const price = Number(listing?.price || 0);
  const totalFee = listing?.sale_fee_status === "ok" ? Number(listing.sale_fee_amount || 0) : null;
  return {
    sku,
    product: listing?.title || analyzed?.product || skuListings[0]?.title || "",
    salePrice: price || analyzed?.average_unit_price || null,
    feePercentage: totalFee != null && price > 0 ? totalFee / price * 100 : null,
    fixedFee: totalFee != null ? 0 : null,
    shipping: listing?.shipping_cost_status === "ok" ? Number(listing.shipping_cost || 0) : analyzed?.average_shipping_per_sale,
    reimbursement: analyzed?.average_shipping_reimbursement_per_sale || 0,
    monthlyDemand: analyzed ? Number(analyzed.average_daily_units || 0) * 30 : null,
    cost: state.data?.sku_costs?.[sku]?.cost,
    source: totalFee != null ? "Anúncio Clássico; tarifa efetiva no preço atual (inclui a parcela fixa)" : "Tarifa Clássico indisponível; informe a tarifa manualmente",
    confidence: analyzed?.confidence || "Referência inicial",
  };
}

function setPurchaseCalculatorValue(form, name, value, digits = 2) {
  if (value == null || !Number.isFinite(Number(value)) || !form.elements[name]) return;
  form.elements[name].value = Number(value).toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function applyPurchaseReference(rawSku) {
  const form = document.querySelector("#purchase-calculator-form");
  const status = document.querySelector("#purchase-reference-status");
  if (!form || !status) return;
  const reference = purchaseReferenceForSku(rawSku);
  if (!reference) {
    status.className = "purchase-reference-status purchase-warning";
    status.textContent = "SKU não encontrado na análise ou nos anúncios sincronizados. Preencha as premissas manualmente.";
    return;
  }
  form.elements.product.value = reference.product || "";
  setPurchaseCalculatorValue(form, "sale_price", reference.salePrice);
  form.elements.fee_percentage.value = "";
  form.elements.fixed_fee.value = "";
  setPurchaseCalculatorValue(form, "fee_percentage", reference.feePercentage);
  setPurchaseCalculatorValue(form, "fixed_fee", reference.fixedFee);
  setPurchaseCalculatorValue(form, "ml_shipping", reference.shipping);
  setPurchaseCalculatorValue(form, "ml_shipping_reimbursement", reference.reimbursement);
  setPurchaseCalculatorValue(form, "monthly_demand", reference.monthlyDemand);
  setPurchaseCalculatorValue(form, "supplier_cost", reference.cost);
  status.className = "purchase-reference-status purchase-positive";
  status.innerHTML = `<strong>${escapeText(reference.sku)}</strong><span>${escapeText(reference.source)} · Confiança: ${escapeText(reference.confidence)}</span>`;
  showToast(`Premissas do SKU ${reference.sku} carregadas como referência.`);
}

function purchaseOpportunityRequest() {
  const form = document.querySelector("#purchase-opportunity-form");
  if (!form) return {};
  const localized = (name) => {
    const value = parseLocalizedNumber(form.elements[name]?.value || "");
    return Number.isFinite(value) ? value : "";
  };
  return {
    brand: form.elements.brand.value.trim(),
    category: form.elements.category.value.trim(),
    max_categories: form.elements.max_categories.value,
    limit: form.elements.limit.value,
    price_min: localized("price_min"),
    price_max: localized("price_max"),
    only_new: form.elements.only_new.checked,
  };
}

function purchaseOpportunityTone(level) {
  if (level === "Muito alta") return "very-high";
  if (level === "Alta") return "high";
  if (level === "Monitorar") return "watch";
  return "exploratory";
}

function renderPurchaseOpportunities() {
  const feedback = document.querySelector("#purchase-opportunity-feedback");
  const summary = document.querySelector("#purchase-opportunity-summary");
  const toolbar = document.querySelector("#purchase-opportunity-toolbar");
  const results = document.querySelector("#purchase-opportunity-results");
  if (!feedback || !summary || !toolbar || !results) return;
  feedback.innerHTML = state.purchaseOpportunityLoading
    ? `<div class="statistics-loading purchase-opportunity-loading"><span></span><strong>${escapeText(state.purchaseOpportunityProgress || "Mapeando os rankings oficiais...")}</strong></div>`
    : state.purchaseOpportunityError
      ? `<div class="notice danger-notice">${escapeText(state.purchaseOpportunityError)}</div>`
      : "";
  if (!state.purchaseOpportunities) {
    summary.innerHTML = "";
    toolbar.hidden = true;
    if (!state.purchaseOpportunityLoading && !state.purchaseOpportunityError) {
      results.innerHTML = `<div class="purchase-opportunity-empty"><span>◎</span><strong>Encontre produtos antes de decidir a compra</strong><p>Informe uma marca para cruzar ranking, preço vencedor, concorrência e o seu catálogo atual.</p></div>`;
    }
    return;
  }
  const report = state.purchaseOpportunities;
  const totals = report.summary || {};
  const cache = report.cache || {};
  const showingWorked = report.only_new === false;
  toolbar.hidden = false;
  summary.innerHTML = `
    <article><span>${showingWorked ? "Produtos encontrados" : "Oportunidades novas"}</span><strong>${Number(totals.opportunities || 0).toLocaleString("pt-BR")}</strong><small>${showingWorked ? "Novos e já trabalhados" : "Fora do catálogo conectado"}</small></article>
    <article><span>Prioridade muito alta</span><strong>${Number(totals.very_high || 0).toLocaleString("pt-BR")}</strong><small>Maior sinal de demanda</small></article>
    <article><span>Categorias analisadas</span><strong>${Number(totals.categories || 0).toLocaleString("pt-BR")}</strong><small>${escapeText((report.categories || []).map((row) => row.name).join(" · ") || "—")}</small></article>
    <article><span>Produtos já trabalhados</span><strong>${Number(totals.already_worked || 0).toLocaleString("pt-BR")}</strong><small>${showingWorked ? "Incluídos nos resultados" : "Identificados e retirados do resultado"}</small></article>`;
  const term = state.purchaseOpportunitySearch.trim().toLowerCase();
  let rows = (report.rows || []).filter((row) => {
    const haystack = `${row.title || ""} ${row.brand || ""} ${row.category || ""} ${row.catalog_product_id || ""}`.toLowerCase();
    return (!term || haystack.includes(term))
      && (state.purchaseOpportunityLevel === "all" || row.opportunity === state.purchaseOpportunityLevel);
  });
  rows = [...rows].sort((a, b) => {
    if (state.purchaseOpportunitySort === "ranking") return Number(a.position || 999) - Number(b.position || 999);
    if (state.purchaseOpportunitySort === "price_asc") return Number(a.winner_price ?? Infinity) - Number(b.winner_price ?? Infinity);
    if (state.purchaseOpportunitySort === "price_desc") return Number(b.winner_price ?? -1) - Number(a.winner_price ?? -1);
    if (state.purchaseOpportunitySort === "competition") return Number(a.competitors ?? Infinity) - Number(b.competitors ?? Infinity);
    return Number(b.score || 0) - Number(a.score || 0);
  });
  const warning = (report.warnings || []).length
    ? `<details class="purchase-opportunity-warning"><summary>${report.warnings.length} aviso(s) da consulta</summary><p>${escapeText(report.warnings.join(" "))}</p></details>`
    : "";
  const restricted = Number(totals.restricted_user_products || 0);
  const restrictionNote = restricted
    ? ` ${restricted.toLocaleString("pt-BR")} referência(s) MLBU sem anúncio verificável foram desconsideradas e substituídas por produtos validados da marca.`
    : "";
  const cacheNote = `<div class="purchase-opportunity-cache"><span>${cache.hit ? "⚡ Resultado reaproveitado do cache" : "✓ Ranking consultado agora"}</span><small>A API não fornece vendas exatas de terceiros; a prioridade usa posição oficial, permanência, concorrência e preço vencedor.${escapeText(restrictionNote)}</small></div>`;
  results.innerHTML = `${cacheNote}${warning}${rows.length ? `<div class="purchase-opportunity-grid">${rows.map((row) => {
    const tone = purchaseOpportunityTone(row.opportunity);
    const logistics = [row.full ? "Full" : "", row.free_shipping ? "Frete grátis" : ""].filter(Boolean).join(" · ") || "Logística não informada";
    const history = Number(row.history_days || 0) > 1 ? `${Number(row.history_days).toLocaleString("pt-BR")} dias observado` : "Primeira observação";
    const rank = row.ranking_available === false
      ? `<b>Catálogo</b><small>sem ranking disponível</small>`
      : `<b>#${Number(row.position || 0).toLocaleString("pt-BR")}</b><small>na categoria</small>`;
    const canSimulate = !row.restricted_detail || row.known_from_own_catalog;
    return `<article class="purchase-opportunity-card ${tone}">
      <div class="purchase-opportunity-card-top"><span class="purchase-opportunity-rank">${rank}</span><span class="purchase-opportunity-level ${tone}">${escapeText(row.opportunity || "Exploratória")}</span></div>
      <div class="purchase-opportunity-product">${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="" loading="lazy" />` : `<span class="purchase-opportunity-image-empty">◎</span>`}<div><strong>${escapeText(row.title || "Produto sem nome")}</strong><span>${escapeText(row.brand || report.brand || "Marca não informada")}</span><small>${escapeText(row.category || row.category_id || "Categoria não informada")}</small></div></div>
      <div class="purchase-opportunity-metrics"><div><span>${escapeText(row.price_label || "Preço vencedor")}</span><strong>${row.winner_price == null ? "Não informado" : money.format(row.winner_price)}</strong></div><div><span>Ofertas no catálogo</span><strong>${row.competitors == null ? "—" : Number(row.competitors).toLocaleString("pt-BR")}</strong></div><div><span>Índice</span><strong>${Number(row.score || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}<small>/100</small></strong></div></div>
      <div class="purchase-opportunity-signals"><span>↗ ${escapeText(row.demand_signal || "Ranking oficial")}</span><span>◉ ${escapeText(logistics)}</span><span>◷ ${escapeText(history)}</span></div>
      <div class="purchase-opportunity-status"><span class="new">${row.worked ? "Já trabalhado" : "Novo na operação"}</span><small>${escapeText(row.catalog_product_id || row.highlight_id || "")}</small></div>
      <div class="purchase-opportunity-actions">${canSimulate ? `<button type="button" class="mini-button" data-use-opportunity="${escapeAttr(row.catalog_product_id || row.id)}">Simular compra</button>` : ""}${row.permalink ? `<a class="mini-button ghost" href="${escapeAttr(row.permalink)}" target="_blank" rel="noopener noreferrer">Ver no Mercado Livre</a>` : ""}</div>
    </article>`;
  }).join("")}</div>` : `<div class="purchase-opportunity-empty"><span>⌕</span><strong>Nenhum produto corresponde aos filtros</strong><p>Experimente limpar a categoria, ampliar a faixa de preço ou exibir todos os níveis.</p></div>`}`;
}

async function loadPurchaseOpportunities() {
  const form = document.querySelector("#purchase-opportunity-form");
  if (!form || state.purchaseOpportunityLoading) return;
  if (!connectedAccounts().length) {
    state.purchaseOpportunityError = "Conecte ao menos uma conta oficial do Mercado Livre para realizar a pesquisa.";
    renderPurchaseOpportunities();
    return;
  }
  state.purchaseOpportunityLoading = true;
  state.purchaseOpportunityError = "";
  state.purchaseOpportunities = null;
  state.purchaseOpportunityProgress = "Identificando a marca e suas principais categorias...";
  const actionId = beginManualAction("Pesquisando oportunidades", state.purchaseOpportunityProgress);
  renderPurchaseOpportunities();
  try {
    let job = await api("/api/purchases/opportunities/query", {
      method: "POST",
      manualProgress: false,
      body: JSON.stringify(purchaseOpportunityRequest()),
    });
    state.purchaseOpportunityJobId = job.id || "";
    const reportDeadline = Date.now() + 60 * 60 * 1000; // 1 h; stalls are caught by pollReportJob
    while (["queued", "processing"].includes(job.status)) {
      state.purchaseOpportunityProgress = job.message || "Enriquecendo ranking, preços e concorrência...";
      updateManualAction(actionId, { message: state.purchaseOpportunityProgress, progress: Number(job.progress || 0) });
      renderPurchaseOpportunities();
      await new Promise((resolve) => setTimeout(resolve, 1300));
      job = await pollReportJob(`/api/statistics/jobs/${encodeURIComponent(job.id)}`, reportDeadline);
    }
    if (job.status !== "completed" || !job.result) throw new Error(job.message || "A pesquisa não foi concluída.");
    state.purchaseOpportunities = job.result;
    finishManualAction(actionId, "success", `${Number(job.result.summary?.opportunities || 0).toLocaleString("pt-BR")} oportunidade(s) encontrada(s).`);
  } catch (error) {
    state.purchaseOpportunityError = error.message || "Não foi possível pesquisar as oportunidades.";
    finishManualAction(actionId, "error", state.purchaseOpportunityError);
  } finally {
    state.purchaseOpportunityLoading = false;
    state.purchaseOpportunityProgress = "";
    renderPurchaseOpportunities();
  }
}

function renderPurchases() {
  renderPurchaseOpportunities();
  const form = document.querySelector("#purchase-analysis-form");
  const feedback = document.querySelector("#purchase-feedback");
  const summary = document.querySelector("#purchase-summary");
  const toolbar = document.querySelector("#purchase-result-toolbar");
  const results = document.querySelector("#purchase-results");
  const methodology = document.querySelector("#purchase-methodology-content");
  if (!form || !feedback || !summary || !toolbar || !results || !methodology) return;
  const selected = form.elements.account.value || "all";
  form.elements.account.innerHTML = `<option value="all">Todas as contas</option>${connectedAccounts()
    .map((account) => `<option value="${escapeAttr(account.id || account.seller_id)}">${escapeText(account.nickname)}</option>`)
    .join("")}`;
  if ([...form.elements.account.options].some((option) => option.value === selected)) form.elements.account.value = selected;
  const today = new Date();
  if (!form.elements.date_from.value) form.elements.date_from.value = localDateValue(new Date(today.getFullYear(), today.getMonth(), 1));
  if (!form.elements.date_to.value) form.elements.date_to.value = localDateValue(today);
  updatePurchasePeriodFields();

  const skuOptions = document.querySelector("#purchase-sku-options");
  if (skuOptions && state.catalogLoaded) {
    const rows = new Map();
    (state.data.catalog || []).forEach((item) => {
      const sku = normalizedSkuKey(item.sku);
      if (sku && sku !== "-" && !rows.has(sku)) rows.set(sku, item.title || sku);
    });
    skuOptions.innerHTML = [...rows.entries()].sort(([a], [b]) => a.localeCompare(b, "pt-BR"))
      .map(([sku, title]) => `<option value="${escapeAttr(sku)}">${escapeText(title)}</option>`).join("");
  }

  feedback.innerHTML = state.purchaseLoading
    ? `<div class="statistics-loading"><span></span><strong>${escapeText(state.purchaseProgress || "Calculando o índice econométrico comercial...")}</strong></div>`
    : state.purchaseError ? `<div class="notice danger-notice">${escapeText(state.purchaseError)}</div>` : "";
  if (!state.purchaseAnalysis) {
    summary.innerHTML = "";
    toolbar.hidden = true;
    methodology.innerHTML = `<p>O índice combina demanda, margem, retorno do capital, posição no catálogo, estabilidade e qualidade dos dados. A análise só é executada quando você solicitar.</p>`;
    results.innerHTML = `<div class="purchase-empty"><span>Configure os filtros e clique em Calcular prioridades de compra.</span></div>`;
    return;
  }
  const analysis = state.purchaseAnalysis;
  const totals = analysis.summary || {};
  toolbar.hidden = false;
  summary.innerHTML = `
    <div><span>SKUs analisados</span><strong>${Number(totals.skus || 0).toLocaleString("pt-BR")}</strong></div>
    <div class="purchase-positive"><span>Reposição sugerida</span><strong>${Number(totals.suggested_reorder || 0).toLocaleString("pt-BR")} un.</strong></div>
    <div><span>Capital estimado</span><strong>${money.format(totals.capital_required || 0)}</strong></div>
    <div class="${Number(totals.profit_amount || 0) >= 0 ? "purchase-positive" : "purchase-negative"}"><span>Resultado no período</span><strong>${money.format(totals.profit_amount || 0)}</strong></div>
    <div><span>Ruptura iminente</span><strong>${Number(totals.urgent || 0).toLocaleString("pt-BR")}</strong></div>
    <div><span>Alta confiança</span><strong>${Number(totals.high_confidence || 0).toLocaleString("pt-BR")}</strong></div>`;
  const term = state.purchaseSearch.trim().toLowerCase();
  const filtered = (analysis.rows || []).filter((row) => {
    const haystack = `${row.sku || ""} ${row.product || ""} ${row.brand || ""}`.toLowerCase();
    return (!term || haystack.includes(term))
      && (state.purchaseAbc === "all" || row.abc_class === state.purchaseAbc)
      && (state.purchaseXyz === "all" || row.xyz_class === state.purchaseXyz)
      && (state.purchaseDecision === "all" || row.decision === state.purchaseDecision);
  });
  const pageInfo = paginate(filtered, state.purchasePage, state.purchasePageSize);
  state.purchasePage = pageInfo.current;
  results.innerHTML = filtered.length ? `${paginationHtml("purchasePage", pageInfo)}
    <div class="purchase-table-wrap"><table class="purchase-table">
      <thead><tr><th>Índice</th><th>SKU / produto</th><th>Curvas</th><th>Vendas</th><th>Estoque</th><th>Reposição</th><th>Resultado</th><th>Decisão</th></tr></thead>
      <tbody>${pageInfo.items.map((row) => `
        <tr>
          <td><span class="purchase-score" style="--score:${Math.round(Number(row.attractiveness_score || 0))}"><strong>${Number(row.attractiveness_score || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}</strong><small>/100</small></span></td>
          <td><div class="purchase-product">${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="" loading="lazy" />` : `<span class="statistics-thumb-empty"></span>`}<span><strong>${escapeText(row.sku)}</strong><small>${escapeText(row.product)}</small><em>${escapeText(row.brand || "Sem marca")} · ${escapeText(row.accounts_label || "-")}</em></span></div></td>
          <td><div class="purchase-curves"><b class="abc-${String(row.abc_class || "c").toLowerCase()}">ABC ${escapeText(row.abc_class || "-")}</b><b class="xyz-${String(row.xyz_class || "z").toLowerCase()}" title="${escapeAttr(row.xyz_reason || "Regularidade da demanda")}">XYZ ${escapeText(row.xyz_class || "-")}</b><small>${Number(row.xyz_frequency || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% dos períodos com venda</small></div></td>
          <td><strong>${Number(row.units || 0).toLocaleString("pt-BR")} un.</strong><small>${Number(row.average_daily_units || 0).toLocaleString("pt-BR", { maximumFractionDigits: 3 })}/dia</small><small>${row.days_since_last_sale == null ? "Sem venda registrada" : `última há ${row.days_since_last_sale} dia(s)`}</small></td>
          <td><strong>${Number(row.current_stock || 0).toLocaleString("pt-BR")} un.</strong><small>${row.coverage_days == null ? "Sem giro" : `${Number(row.coverage_days).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} dias de cobertura`}</small><small>${escapeText(row.stock_status)}</small></td>
          <td><strong>${Number(row.suggested_reorder || 0).toLocaleString("pt-BR")} un.</strong><small>Ponto: ${Number(row.reorder_point || 0)} · alvo: ${Number(row.target_stock || 0)}</small><small>Custo máx.: ${row.maximum_purchase_cost == null ? "-" : money.format(row.maximum_purchase_cost)}</small></td>
          <td class="${Number(row.profit_amount || 0) >= 0 ? "purchase-positive" : "purchase-negative"}"><strong>${row.profit_amount == null ? "Sem custo" : money.format(row.profit_amount)}</strong><small>${row.profit_percentage == null ? "Margem indisponível" : `${Number(row.profit_percentage).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}% de margem`}</small><small>${row.monthly_roi == null ? "ROI indisponível" : `${Number(row.monthly_roi).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}% ROI mensal`}</small></td>
          <td><span class="purchase-decision ${purchaseDecisionTone(row.decision)}">${escapeText(row.decision)}</span><small>Confiança ${escapeText(String(row.confidence || "-").toLowerCase())} · ${Number(row.confidence_score || 0).toLocaleString("pt-BR", { maximumFractionDigits: 0 })}%</small><details class="purchase-row-reason"><summary>Entender decisão</summary><p>${escapeText(purchaseRecommendationText(row))}.</p></details></td>
        </tr>`).join("")}</tbody>
    </table></div>${paginationHtml("purchasePage", pageInfo)}` : `<div class="notice">Nenhum SKU corresponde aos filtros do resultado.</div>`;
  const method = analysis.methodology || {};
  methodology.innerHTML = `
    <div class="purchase-methodology-grid">
      <section><strong>Índice de atratividade</strong><p>${escapeText(method.index || "-")}</p></section>
      <section><strong>Curvas ABC e XYZ</strong><p>${escapeText(method.abc || "-")} ${escapeText(method.xyz || "-")}</p></section>
      <section><strong>Premissas desta análise</strong><p>Reposição em ${Number(analysis.lead_time_days || 0)} dias, revisão a cada ${Number(analysis.review_days || 0)} dias, serviço de ${Number(analysis.service_level || 0).toLocaleString("pt-BR")}% e margem alvo de ${Number(analysis.desired_margin || 0).toLocaleString("pt-BR")}%.</p></section>
      <section><strong>Estoque físico</strong><p>${escapeText(method.stock || "-")}</p></section>
    </div>
    <div class="purchase-formulas"><span><b>Segurança</b> = fator de serviço × desvio diário × raiz do prazo</span><span><b>Ponto de reposição</b> = demanda durante o prazo + segurança</span><span><b>Estoque alvo</b> = demanda no prazo e ciclo + segurança</span><span><b>Custo máximo</b> = líquido médio × (1 − margem desejada)</span></div>
    ${analysis.truncated ? `<div class="notice warning-notice">A API atingiu o limite da consulta. Reduza o período para elevar a confiança.</div>` : ""}`;
}

async function loadPurchaseAnalysis() {
  const form = document.querySelector("#purchase-analysis-form");
  if (!form || !connectedAccounts().length) return;
  state.purchaseLoading = true;
  state.purchaseError = "";
  state.purchaseProgress = "Preparando a análise no servidor...";
  const actionId = beginManualAction("Analisando compras", state.purchaseProgress);
  renderPurchases();
  try {
    let job = await api("/api/purchases/query", { method: "POST", manualProgress: false, body: JSON.stringify(purchaseRequestFromForm()) });
    state.purchaseJobId = job.id || "";
    const reportDeadline = Date.now() + 60 * 60 * 1000; // 1 h; stalls are caught by pollReportJob
    while (["queued", "processing"].includes(job.status)) {
      state.purchaseProgress = job.message || "Calculando demanda, curvas e reposição...";
      updateManualAction(actionId, { message: state.purchaseProgress, progress: Number(job.progress || 0) });
      renderPurchases();
      await new Promise((resolve) => setTimeout(resolve, 1600));
      job = await pollReportJob(`/api/statistics/jobs/${encodeURIComponent(job.id)}`, reportDeadline);
    }
    if (job.status !== "completed" || !job.result) throw new Error(job.message || "A análise de compras não foi concluída.");
    state.purchaseAnalysis = job.result;
    state.purchasePage = 1;
    finishManualAction(actionId, "success", "Inteligência de compras concluída.");
  } catch (error) {
    state.purchaseAnalysis = null;
    state.purchaseError = error.message || "Não foi possível analisar as compras.";
    finishManualAction(actionId, "error", state.purchaseError);
  } finally {
    state.purchaseLoading = false;
    state.purchaseProgress = "";
    renderPurchases();
  }
}

function calculatePurchaseViability(form) {
  const number = (name, fallback = 0) => {
    const parsed = parseLocalizedNumber(form.elements[name].value);
    return Number.isFinite(parsed) ? parsed : fallback;
  };
  const supplierCost = number("supplier_cost", NaN);
  const quantity = Math.max(1, Math.round(number("quantity", 1)));
  const inboundFreight = Math.max(0, number("inbound_freight"));
  const additionalRate = Math.max(0, number("additional_percentage")) / 100;
  const salePrice = number("sale_price", NaN);
  const feeRate = Math.max(0, Math.min(0.9, number("fee_percentage") / 100));
  const fixedFee = Math.max(0, number("fixed_fee"));
  const shipping = Math.max(0, number("ml_shipping"));
  const shippingReimbursement = Math.max(0, number("ml_shipping_reimbursement"));
  const monthlyDemand = Math.max(0, number("monthly_demand"));
  const leadTime = Math.max(1, number("lead_time", 15));
  const paymentDays = Math.max(0, number("payment_days"));
  const desiredMargin = Math.max(0, Math.min(0.9, number("desired_margin", 20) / 100));
  const coverageMonths = Math.max(0.25, number("coverage_months", 1.5));
  if (!Number.isFinite(supplierCost) || supplierCost < 0 || !Number.isFinite(salePrice) || salePrice <= 0) {
    throw new Error("Informe custo do fornecedor e preço de venda válidos.");
  }
  const acquisitionUnit = supplierCost * (1 + additionalRate) + inboundFreight / quantity;
  const percentageFee = salePrice * feeRate;
  const fee = percentageFee + fixedFee;
  const net = salePrice - percentageFee - fixedFee - shipping + shippingReimbursement;
  const profit = net - acquisitionUnit;
  const margin = net > 0 ? profit / net * 100 : -100;
  const roi = acquisitionUnit > 0 ? profit / acquisitionUnit * 100 : null;
  const breakEven = feeRate < 1 ? Math.max(0, acquisitionUnit + fixedFee + shipping - shippingReimbursement) / (1 - feeRate) : null;
  const desiredPrice = feeRate < 1 && desiredMargin < 1 ? Math.max(0, acquisitionUnit / (1 - desiredMargin) + fixedFee + shipping - shippingReimbursement) / (1 - feeRate) : null;
  const maximumAcquisitionUnit = Math.max(0, net * (1 - desiredMargin));
  const maximumSupplierCost = Math.max(0, (maximumAcquisitionUnit - inboundFreight / quantity) / Math.max(0.0001, 1 + additionalRate));
  const discountRequired = supplierCost > maximumSupplierCost && supplierCost > 0 ? (supplierCost - maximumSupplierCost) / supplierCost * 100 : 0;
  const capital = acquisitionUnit * quantity;
  const sellThroughMonths = monthlyDemand > 0 ? quantity / monthlyDemand : null;
  const recommendedLot = monthlyDemand > 0 ? Math.max(1, Math.ceil(monthlyDemand * coverageMonths)) : null;
  const excessUnits = recommendedLot == null ? null : Math.max(0, quantity - recommendedLot);
  const monthlyProfit = profit * monthlyDemand;
  const paybackMonths = monthlyProfit > 0 ? capital / monthlyProfit : null;
  const cashCycleDays = (sellThroughMonths == null ? 180 : sellThroughMonths * 30) + leadTime - paymentDays;
  const marginScore = Math.max(0, Math.min(100, (margin + 5) / 35 * 100));
  const roiScore = Math.max(0, Math.min(100, ((roi || 0) + 5) / 55 * 100));
  const rotationScore = sellThroughMonths == null ? 10 : Math.max(0, Math.min(100, 120 - sellThroughMonths * 30));
  const cashScore = Math.max(0, Math.min(100, 100 - Math.max(0, cashCycleDays) / 1.8));
  const score = Math.max(0, Math.min(100, marginScore * 0.35 + roiScore * 0.30 + rotationScore * 0.20 + cashScore * 0.15));
  let decision = score >= 75 ? "Compra atrativa" : score >= 55 ? "Negociar e comprar" : score >= 35 ? "Compra cautelosa" : "Não recomendado";
  if (profit <= 0) decision = "Não recomendado";
  else if (margin < desiredMargin * 100) decision = "Negociar custo";
  else if (monthlyDemand <= 0) decision = "Validar demanda";
  else if (excessUnits != null && recommendedLot && quantity > recommendedLot * 1.5) decision = "Reduzir lote";
  const notes = [];
  if (supplierCost > maximumSupplierCost) notes.push(`Negocie o custo unitário para até ${money.format(maximumSupplierCost)} (${discountRequired.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}% abaixo da proposta).`);
  else notes.push(`O custo ofertado está ${money.format(maximumSupplierCost - supplierCost)} abaixo do limite para a margem desejada.`);
  if (recommendedLot == null) notes.push("A demanda ainda não foi validada; trate o lote como capital de risco.");
  else if (excessUnits > 0) notes.push(`O lote mínimo supera a cobertura desejada em ${excessUnits.toLocaleString("pt-BR")} unidade(s).`);
  else notes.push(`O lote mínimo cabe na referência de ${coverageMonths.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} mês(es) de demanda.`);
  if (cashCycleDays > 0) notes.push(`O caixa fica exposto por aproximadamente ${Math.ceil(cashCycleDays).toLocaleString("pt-BR")} dia(s).`);
  else notes.push("O prazo de pagamento cobre o ciclo estimado de venda e reposição.");
  return { acquisitionUnit, quantity, percentageFee, fixedFee, fee, shipping, shippingReimbursement, net, profit, margin, roi, breakEven, desiredPrice, maximumSupplierCost, discountRequired, capital, sellThroughMonths, recommendedLot, excessUnits, paybackMonths, cashCycleDays, coverageMonths, score, decision, notes };
}

function renderPurchaseCalculatorResult(values) {
  const root = document.querySelector("#purchase-calculator-results");
  if (!root) return;
  const positive = values.profit >= 0 && values.decision !== "Não recomendado";
  root.innerHTML = `
    <div class="purchase-decision-board">
      <div class="purchase-calculator-verdict ${positive ? "purchase-positive" : "purchase-negative"}"><span>Decisão sugerida</span><strong>${escapeText(values.decision)}</strong><em>Índice ${values.score.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}/100</em></div>
      <div class="purchase-positive"><span>Custo máximo no fornecedor</span><strong>${money.format(values.maximumSupplierCost)}</strong><em>Para preservar a margem informada</em></div>
      <div class="${values.excessUnits > 0 ? "purchase-warning" : "purchase-positive"}"><span>Lote coerente com a demanda</span><strong>${values.recommendedLot == null ? "Não calculado" : `${values.recommendedLot.toLocaleString("pt-BR")} un.`}</strong><em>${values.excessUnits > 0 ? `${values.excessUnits.toLocaleString("pt-BR")} acima da referência` : `${values.coverageMonths.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} mês(es) de cobertura`}</em></div>
    </div>
    <div class="purchase-result-grid">
      <div><span>Custo posto unitário</span><strong>${money.format(values.acquisitionUnit)}</strong></div>
      <div><span>Capital necessário</span><strong>${money.format(values.capital)}</strong></div>
      <div><span>Tarifa percentual</span><strong>${money.format(values.percentageFee)}</strong></div>
      <div><span>Custo fixo</span><strong>${money.format(values.fixedFee)}</strong></div>
      <div><span>Frete − crédito</span><strong>${money.format(values.shipping - values.shippingReimbursement)}</strong></div>
      <div><span>Valor líquido</span><strong>${money.format(values.net)}</strong></div>
      <div class="${values.profit >= 0 ? "purchase-positive" : "purchase-negative"}"><span>Lucro / prejuízo unitário</span><strong>${money.format(values.profit)}</strong><em>${values.margin.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}% de margem</em></div>
      <div><span>ROI unitário</span><strong>${values.roi == null ? "-" : `${values.roi.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`}</strong></div>
      <div><span>Preço de equilíbrio</span><strong>${values.breakEven == null ? "-" : money.format(values.breakEven)}</strong></div>
      <div class="purchase-positive"><span>Preço para margem desejada</span><strong>${values.desiredPrice == null ? "-" : money.format(values.desiredPrice)}</strong></div>
      <div><span>Prazo para vender o lote</span><strong>${values.sellThroughMonths == null ? "Sem demanda" : `${values.sellThroughMonths.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mês(es)`}</strong></div>
      <div><span>Payback estimado</span><strong>${values.paybackMonths == null ? "Não recupera" : `${values.paybackMonths.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mês(es)`}</strong></div>
    </div>
    <div class="purchase-negotiation-notes"><strong>Pontos para a negociação</strong><ul>${values.notes.map((note) => `<li>${escapeText(note)}</li>`).join("")}</ul></div>`;
}

function renderCatalog() {
  const list = document.querySelector("#catalog-list");
  const renderAnchor = captureListingAnchor(list);
  if (!state.catalogLoaded) {
    list.innerHTML = `<div class="notice">Carregando anúncios e disputa de catálogo em segundo plano...</div>`;
    loadCatalogInBackground();
    return;
  }
  renderFilterOptions();
  updateCatalogSalesFilterFields();
  const term = state.catalogSearch.toLowerCase();
  const filtered = state.data.catalog.filter((item) => {
    const text = `${item.title} ${item.sku} ${item.id}`.toLowerCase();
    return isCatalogListing(item)
      && (state.filter === "all" || (state.filter === "internal" ? item.internal_competition : item.status === state.filter))
      && (state.catalogAccount === "all" || item.account === state.catalogAccount)
      && (state.catalogMlStatus === "all" || normalizedMlStatus(item.meli_status) === state.catalogMlStatus)
      && (state.catalogStock === "all" || (state.catalogStock === "zero" ? Number(item.stock) === 0 : Number(item.stock) > 0))
      && catalogMatchesSalesFilter(item)
      && (!term || text.includes(term));
  });
  const pageInfo = paginate(filtered, state.catalogPage);
  state.catalogPage = pageInfo.current;
  list.innerHTML = filtered.length ? paginationHtml("catalogPage", pageInfo) + pageInfo.items
    .map(
      (item) => `
        <article class="catalog-item ${item.status}" data-listing-id="${escapeAttr(item.id)}">
          <a class="product-media" href="${catalogPublicUrl(item)}" target="_blank" rel="noreferrer" aria-label="Abrir catálogo ${item.catalog_product_id || item.id}">
            ${item.thumbnail ? `<img src="${item.thumbnail}" alt="${item.title}" loading="lazy" />` : `<span>${(item.title || item.id).slice(0, 2).toUpperCase()}</span>`}
          </a>
          <div>
            <div class="catalog-title">
              <span class="status-dot status-${item.status}"></span>
              <strong>${item.title}</strong>
              <span class="badge ${item.status}">${item.internal_competition ? labels.internal : labels[item.status]}</span>
            </div>
            <p class="card-section-label">Seu anúncio</p>
            <div class="item-facts">
              ${fact("Loja", item.account)}
              ${fact("SKU", item.sku)}
              ${fact("Anúncio ML", item.id)}
              ${fact("Tipo", listingTypeLabel(item.listing_type_id))}
              ${fact("Catálogo", item.catalog_product_id)}
              ${fact("Estoque", item.stock)}
              ${fact("Preço", money.format(item.price))}
              ${item.meli_status ? fact("Status ML", statusLabel(item.meli_status)) : ""}
            </div>
            <p class="card-section-label">Disputa do catálogo</p>
            <div class="item-facts item-facts-competition">
              ${fact("Vencedor", catalogWinnerName(item))}
              ${fact("Preço vencedor", catalogWinnerPrice(item))}
              ${fact("Tipo vencedor", catalogWinnerType(item))}
              ${item.winner_confirmed && item.winner_item_id ? fact("Anúncio vencedor", item.winner_item_id) : ""}
              ${item.status === "winning" && item.runner_up_name ? fact("Próxima oferta", item.runner_up_name) : ""}
              ${item.status === "winning" && item.runner_up_price ? fact("Preço próxima oferta", money.format(item.runner_up_price)) : ""}
              ${catalogWinnerSourceValue(item) ? fact("Fonte vencedor", catalogWinnerSourceValue(item)) : ""}
              ${fact("Preço p/ ganhar", item.price_to_win ? money.format(item.price_to_win) : "Sem sugestão ML")}
              ${item.competition_checked_at ? fact("Verificado em", formatDateBR(item.competition_checked_at)) : ""}
            </div>
            <p class="card-section-label">Valores por venda</p>
            <div class="commercial-strip">
              ${shippingCostFact(item)}
              ${fact("Tarifa de venda", saleFeeLabel(item))}
              ${fact("Valor líquido", netSaleLabel(item))}
              ${fact("Custo do SKU", costLabel(item))}
              ${profitFact(item)}
              ${fact("Última venda do SKU", itemCommercialValues(item).lastSale.date ? formatDateBR(itemCommercialValues(item).lastSale.date) : "Sem venda sincronizada")}
            </div>
            <div class="progress"><span style="width:${Math.max(0, Math.min(100, Number(item.share) || 0))}%; background:${colors[item.status] || colors.paused}; color:${colors[item.status] || colors.paused}"></span></div>
            <p class="catalog-action">${item.action}</p>
            ${item.competition_reason ? `<p class="catalog-action subtle-action">Competição: ${competitionReasonLabel(item.competition_reason)}</p>` : ""}
            ${item.official_source ? `
              <div class="price-tools">
                <label>Novo preço
                  <span class="money-field"><input type="number" min="0" step="0.01" value="${item.price || 0}" data-catalog-price-input="${item.id}" /></span>
                </label>
                <button class="icon-button catalog-profit-calculator-button" type="button" data-catalog-profit-calculator="${item.id}" title="Calcular lucro, prejuízo e margem" aria-label="Abrir calculadora de rentabilidade de ${escapeAttr(item.title || item.id)}">${calculatorIcon()}</button>
                <button class="mini-button" data-save-catalog-price="${item.id}">Salvar preço</button>
                ${item.price_to_win
                  ? `<button class="mini-button win-button" data-win-catalog="${item.id}">Ganhar catálogo por ${money.format(item.price_to_win)}</button>`
                  : `<button class="mini-button" disabled title="O Mercado Livre não retornou preço sugerido para este anúncio.">Sem sugestão ML</button>`}
              </div>
            ` : ""}
          </div>
          <div class="score" style="--share:${Math.max(0, Math.min(100, Number(item.share) || 0))}">
            <small>Participação estimada</small>
            <strong>${Math.max(0, Math.min(100, Number(item.share) || 0))}%</strong>
            <small>Vencedor: ${catalogWinnerName(item)} · ${catalogWinnerType(item)}</small>
          </div>
        </article>
      `
    )
    .join("") + paginationHtml("catalogPage", pageInfo) : `<div class="notice">Nenhum anúncio de catálogo encontrado.</div>`;
  queueOfficialPriceRefresh(pageInfo.items);
  queueShippingCostRefresh(pageInfo.items);
  queueSaleFeeRefresh(pageInfo.items);
  restoreListingAnchor(list, renderAnchor);
}

function catalogWinnerName(item) {
  if (item.winner_confirmed && item.winner_name) return item.winner_name;
  return "Aguardando API oficial";
}

function catalogPublicUrl(item) {
  return item.catalog_product_id && item.catalog_product_id !== "-"
    ? `https://www.mercadolivre.com.br/p/${item.catalog_product_id}`
    : item.permalink || "#";
}

function catalogWinnerType(item) {
  if (!item.winner_confirmed) return "Não informado";
  return ({gold_special: "Clássico", gold_pro: "Premium"})[item.winner_listing_type_id] || "Não informado";
}

function catalogWinnerPrice(item) {
  const value = item.winner_price;
  return value ? money.format(value) : "-";
}

function catalogWinnerSourceValue(item) {
  if (item.winner_confirmed && item.winner_source) return catalogWinnerSource(item.winner_source);
  return "";
}

function catalogWinnerSource(source) {
  const sources = {
    price_to_win: "API oficial",
    price_to_win_winner: "API oficial · price_to_win v2",
    product_buy_box_winner: "API oficial · produto",
    products_items_winner_marker: "API catálogo",
    public_product_page: "Página pública ML",
    catalog_reference: "Catálogo ML",
    catalog_lowest_active_offer: "Menor oferta ativa ML",
    public_purchase_options: "Página pública ML",
  };
  return sources[source] || "Mercado Livre";
}

function renderFilterOptions() {
  const accounts = ["all", ...new Set(state.data.catalog.map((item) => item.account).filter(Boolean))];
  const mlStatuses = ["all", "active", "paused", "under_review"];
  setOptions("#catalog-account-filter", accounts, state.catalogAccount, "Todas");
  setOptions("#catalog-ml-status-filter", mlStatuses, state.catalogMlStatus, "Todos", statusLabel);
  setOptions("#ads-account-filter", accounts, state.adsAccount, "Todas");
  renderAdsOfficialStoreOptions();
  setOptions("#ads-status-filter", mlStatuses, state.adsStatus, "Todos", statusLabel);
}

function setOptions(selector, values, current, allLabel, formatter = (value) => value) {
  const el = document.querySelector(selector);
  if (!el) return;
  const old = el.value || current;
  const key = values.join("|");
  if (el.dataset.optionsKey !== key) {
    el.innerHTML = values.map((value) => `<option value="${value}">${value === "all" ? allLabel : formatter(value)}</option>`).join("");
    el.dataset.optionsKey = key;
  }
  el.value = values.includes(old) ? old : current;
}

const adsOfficialStoreLabels = new Map();
function adsOfficialStore(item) {
  const id=item.official_store_id;
  const account=String(item.account_id || item.account || '');
  const owner=(state.data.accounts || []).find(row => [row.id, row.seller_id, row.nickname].some(value => value != null && String(value) === account));
  const key=id==null || id==='' ? 'none' : JSON.stringify([account,String(id)]);
  const label=key==='none' ? 'Loja oficial não informada' : owner?.official_store_names?.[id] || item.official_store_name || adsOfficialStoreLabels.get(key) || `Loja oficial #${id}`;
  return {key,label};
}
function renderAdsOfficialStoreOptions() {
  const select=document.querySelector('#ads-official-store-filter');if(!select)return;
  const options=new Map();adsOfficialStoreLabels.clear();
  for(const item of state.data.catalog) {
    const store=adsOfficialStore(item);
    if(store.key!=='none' && item.official_store_name)adsOfficialStoreLabels.set(store.key,item.official_store_name);
  }
  for (const account of state.data.accounts || []) {
    for (const [id, name] of Object.entries(account.official_store_names || {})) {
      if (!name) continue;
      for (const identity of [account.id, account.seller_id, account.nickname]) {
        if (identity != null && identity !== '') adsOfficialStoreLabels.set(JSON.stringify([String(identity), String(id)]), name);
      }
    }
  }
  for(const item of state.data.catalog) {
    if(state.adsAccount!=='all' && item.account!==state.adsAccount)continue;
    const store=adsOfficialStore(item);
    options.set(store.key,store.label+(state.adsAccount==='all' && store.key!=='none' ? ` · ${item.account || item.account_id || ''}` : ''));
  }
  if(state.adsOfficialStore!=='all' && !options.has(state.adsOfficialStore))state.adsOfficialStore='all';
  const entries=[...options].sort((a,b)=>a[1].localeCompare(b[1],'pt-BR'));
  const signature=JSON.stringify(entries);
  if(select.dataset.optionsKey!==signature){
    select.innerHTML='<option value="all">Todas as lojas oficiais</option>'+entries.map(([key,label])=>`<option value="${escapeAttr(key)}">${escapeText(label)}</option>`).join('');
    select.dataset.optionsKey=signature;
  }
  select.value=state.adsOfficialStore;
}

function renderAds() {
  const list = document.querySelector("#ads-list");
  const renderAnchor = captureListingAnchor(list);
  if (!state.catalogLoaded) {
    if (state.catalogError) {
      list.innerHTML = `<div class="notice danger-notice" role="alert">Não foi possível carregar os anúncios. ${escapeText(state.catalogError)} <button type="button" data-retry-catalog>Tentar novamente</button></div>`;
      list.querySelector('[data-retry-catalog]').onclick = () => { loadCatalogInBackground(true); renderAds(); };
    } else {
      list.innerHTML = `<div class="notice" role="status">Carregando anúncios em segundo plano...</div>`;
      loadCatalogInBackground();
    }
    return;
  }
  if (!list || !state.data) return;
  renderFilterOptions();
  const productTerm = state.adsProduct.toLowerCase();
  const brandTerm = state.adsBrand.toLowerCase();
  const skuTerm = state.adsSku.trim().toLowerCase();
  const codeTerm = state.adsCode.toLowerCase();
  const filtered = state.data.catalog.filter((item) => {
    const title = `${item.title || ""}`.toLowerCase();
    const brand = `${item.brand || ""}`.toLowerCase();
    const sku = `${item.sku || ""}`.trim().toLowerCase();
    const code = `${item.id || ""}`.toLowerCase();
    return (state.adsAccount === "all" || item.account === state.adsAccount)
      && (state.adsOfficialStore === "all" || adsOfficialStore(item).key === state.adsOfficialStore)
      && (state.adsStatus === "all" || normalizedMlStatus(item.meli_status) === state.adsStatus)
      && (state.adsListingType === "all" || item.listing_type_id === state.adsListingType)
      && (state.adsCatalog === "all" || (state.adsCatalog === "catalog" ? isCatalogItem(item) : !isCatalogItem(item)))
      && (state.adsFlex === "all" || (state.adsFlex === "active" ? item.shipping_logistic_type === "self_service" : item.shipping_logistic_type !== "self_service"))
      && (state.adsPickup === "all" || (state.adsPickup === "active" ? item.local_pick_up === true : item.local_pick_up !== true))
      && (state.adsAvailability === "all" || (state.adsAvailability === "delayed" ? Number(item.manufacturing_time || 0) > 0 : Number(item.manufacturing_time || 0) <= 0))
      && (state.adsProfit === "all"
        || (state.adsProfit === "cost"
          ? itemCommercialValues(item).cost !== null
          : itemCommercialValues(item).profitStatus === state.adsProfit))
      && (!productTerm || title.includes(productTerm))
      && (!brandTerm || brand.includes(brandTerm) || title.includes(brandTerm))
      && (!skuTerm || sku === skuTerm)
      && (!codeTerm || code.includes(codeTerm));
  });
  const inventory = filtered.reduce((summary, item) => {
    const stock = Math.max(0, Number(item.stock) || 0);
    const price = Math.max(0, Number(item.price) || 0);
    summary.units += stock;
    if (!String(item.sku || "").toUpperCase().includes("KIT")) {
      summary.value += stock * price;
      const commercial = itemCommercialValues(item);
      if (commercial.cost !== null) summary.costValue += commercial.cost * stock;
      else summary.missingCosts += 1;
      if (commercial.net !== null) summary.netValue += commercial.net * stock;
      else summary.pendingFees += 1;
      if (commercial.profit !== null) summary.profitValue += commercial.profit * stock;
      else summary.pendingCosts += 1;
    } else {
      summary.excludedKitSkus += 1;
      summary.kit.units += stock;
      summary.kit.value += stock * price;
      const commercial = itemCommercialValues(item);
      if (commercial.cost !== null) summary.kit.costValue += commercial.cost * stock;
      else summary.kit.missingCosts += 1;
      if (commercial.net !== null) summary.kit.netValue += commercial.net * stock;
      else summary.kit.pendingFees += 1;
      if (commercial.profit !== null) summary.kit.profitValue += commercial.profit * stock;
      else summary.kit.pendingCosts += 1;
    }
    return summary;
  }, {
    units: 0,
    value: 0,
    costValue: 0,
    netValue: 0,
    profitValue: 0,
    missingCosts: 0,
    pendingFees: 0,
    pendingCosts: 0,
    excludedKitSkus: 0,
    kit: { units: 0, value: 0, costValue: 0, netValue: 0, profitValue: 0, missingCosts: 0, pendingFees: 0, pendingCosts: 0 },
  });
  const inventorySummary = document.querySelector("#ads-inventory-summary");
  const feeCompleted = filtered.filter((item) => item.sale_fee_status === "ok").length;
  const feePending = Math.max(0, filtered.length - feeCompleted);
  const feePercent = filtered.length ? (feeCompleted / filtered.length * 100) : 100;
  const globalFeeProgress = state.data.sale_fee_progress || {};
  if (inventorySummary) inventorySummary.innerHTML = `
    <div><span>Anúncios filtrados</span><strong>${filtered.length.toLocaleString("pt-BR")}</strong></div>
    <div><span>Unidades em estoque</span><strong>${inventory.units.toLocaleString("pt-BR")}</strong></div>
    <div class="inventory-value"><span>Estoque a preço de venda <small>SKUs com KIT não entram no valor</small></span><strong>${money.format(inventory.value)}</strong></div>
    <div class="inventory-value cost"><span>Estoque a preço de custo <small>Custo unitário x estoque; sem SKUs com KIT${inventory.missingCosts ? ` · ${inventory.missingCosts} item(ns) sem custo` : ""}</small></span><strong>${money.format(inventory.costValue)}</strong></div>
    <div class="inventory-value net"><span>Estoque a valor líquido <small>Venda - tarifa - frete; sem SKUs com KIT${inventory.pendingFees ? ` · ${inventory.pendingFees} tarifa(s) calculando` : ""}</small></span><strong>${money.format(inventory.netValue)}</strong></div>
    <div class="${inventory.profitValue >= 0 ? "inventory-value profit-positive" : "profit-negative"}"><span>Resultado potencial do estoque <small>Valor líquido - custo; sem SKUs com KIT${inventory.pendingCosts ? ` · ${inventory.pendingCosts} item(ns) sem cálculo completo` : ""}</small></span><strong>${money.format(inventory.profitValue)}</strong></div>
    <div class="fee-progress-card"><span>Tarifas dos anúncios filtrados <small>${feeCompleted.toLocaleString("pt-BR")} concluídas · ${feePending.toLocaleString("pt-BR")} pendentes${globalFeeProgress.estimated_label ? ` · previsão geral: ${escapeText(globalFeeProgress.estimated_label)}` : ""}</small></span><strong>${feePercent.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</strong><i><b style="width:${Math.max(0, Math.min(100, feePercent))}%"></b></i></div>
    <details class="kit-inventory-summary" ${state.kitInventoryOpen ? "open" : ""}>
      <summary>Resumo financeiro dos SKUs KIT <small>${inventory.excludedKitSkus.toLocaleString("pt-BR")} anúncio(s)</small></summary>
      <div>
        <article><span>Unidades KIT</span><strong>${inventory.kit.units.toLocaleString("pt-BR")}</strong></article>
        <article><span>Estoque a preço de venda</span><strong>${money.format(inventory.kit.value)}</strong></article>
        <article><span>Estoque a preço de custo</span><strong>${money.format(inventory.kit.costValue)}</strong><small>${inventory.kit.missingCosts ? `${inventory.kit.missingCosts} sem custo cadastrado` : "Custos completos"}</small></article>
        <article><span>Estoque a valor líquido</span><strong>${money.format(inventory.kit.netValue)}</strong><small>${inventory.kit.pendingFees ? `${inventory.kit.pendingFees} tarifa(s) pendentes` : "Tarifas completas"}</small></article>
        <article class="${inventory.kit.profitValue >= 0 ? "profit-positive" : "profit-negative"}"><span>Resultado potencial</span><strong>${money.format(inventory.kit.profitValue)}</strong><small>${inventory.kit.pendingCosts ? `${inventory.kit.pendingCosts} sem cálculo completo` : "Resultado completo"}</small></article>
      </div>
    </details>
  `;
  const pageInfo = paginate(filtered, state.adsPage);
  state.adsPage = pageInfo.current;
  list.innerHTML = filtered.length ? paginationHtml("adsPage", pageInfo) + pageInfo.items.map((item) => `
    <article class="ad-item ${state.adsSelectedIds.has(item.id) ? "selected" : ""}" data-listing-id="${escapeAttr(item.id)}">
      <label class="ad-select" title="Selecionar anúncio para alteração em massa"><input type="checkbox" data-select-ad="${item.id}" ${state.adsSelectedIds.has(item.id) ? "checked" : ""} /><span></span></label>
      <a class="product-media ad-product-media" href="${item.permalink || "#"}" target="_blank" rel="noreferrer">
        ${item.thumbnail ? `<img src="${item.thumbnail}" alt="${item.title}" loading="lazy" />` : `<span>${(item.title || item.id).slice(0, 2).toUpperCase()}</span>`}
      </a>
      <div class="ad-main">
        <div class="ad-title-row">
          <div class="ad-title-copy">
            <strong>${escapeText(item.title || item.id)}</strong>
            ${(() => {
              const edit = adTitleEditState(item);
              return `<button class="icon-button ad-title-edit-button" type="button" data-edit-ad-title="${escapeAttr(item.id)}" title="${escapeAttr(edit.reason)}" aria-label="${escapeAttr(edit.reason)}" ${edit.allowed ? "" : "disabled"}>${pencilIcon()}</button>`;
            })()}
          </div>
          <div class="ad-title-actions">
            <button class="icon-button ad-profit-calculator-button" type="button" data-profit-calculator="${item.id}" title="Calcular lucro, prejuízo e margem" aria-label="Abrir calculadora de rentabilidade de ${escapeAttr(item.title || item.id)}">${calculatorIcon()}</button>
            <span class="badge ${normalizedMlStatus(item.meli_status) === "paused" ? "paused" : "winning"}">${statusLabel(item.meli_status || item.status)}</span>
          </div>
        </div>
        <p class="card-section-label">Dados do anúncio</p>
        <div class="ad-facts ad-facts-general" aria-label="Dados gerais do anúncio">
          ${fact("Conta", item.account)}
          ${fact("Loja oficial", adsOfficialStore(item).label)}
          ${fact("Código do anúncio", item.id)}
          ${fact("SKU", item.sku || "-")}
          ${item.brand ? fact("Marca", item.brand) : ""}
          ${fact("Tipo", listingTypeLabel(item.listing_type_id))}
          ${fact("Modalidade", isCatalogItem(item) ? "Catálogo" : "Tradicional")}
          ${flexStatusBadge(item.shipping_logistic_type)}
          ${fact("Retirada pessoal", item.local_pick_up ? "Ativa" : "Inativa")}
          ${fact("Status do anúncio", statusLabel(item.meli_status || item.status))}
        </div>
        <p class="card-section-label">Valores por venda</p>
        <div class="ad-facts ad-commercial-facts" aria-label="Valores do anúncio">
          ${shippingCostFact(item)}
          ${fact("Tarifa de venda", saleFeeLabel(item))}
          ${fact("Valor líquido por venda", netSaleLabel(item))}
          ${fact("Custo do SKU", costLabel(item))}
          ${profitFact(item)}
        </div>
        <div class="inline-edit">
          <p class="card-section-label">Preço e estoque</p>
          <div class="inline-edit-row ad-stock-row">
            <label>Preço <span class="money-field"><input type="number" min="0" step="0.01" value="${item.price || 0}" data-original-value="${item.price || 0}" data-price-input="${item.id}" /></span></label>
            <label>Preço de lista <span class="money-field"><input type="number" min="0" step="0.01" value="${item.list_price ?? ""}" data-original-value="${item.list_price ?? ""}" data-list-price-input="${item.id}" placeholder="Opcional" /></span><small>Enviado ao campo Preço do anúncio no Mercado Livre.</small></label>
            <label>Estoque <input type="number" min="0" step="1" value="${item.stock || 0}" data-original-value="${item.stock || 0}" data-stock-input="${item.id}" /></label>
            <label>Disponibilidade <span class="unit-field"><input type="number" min="0" max="45" step="1" value="${Number(item.manufacturing_time || 0)}" data-original-value="${Number(item.manufacturing_time || 0)}" data-manufacturing-time-input="${item.id}" /><span>dias</span></span><small>Use 0 para disponibilidade imediata.</small></label>
          </div>
          <p class="card-section-label">Embalagem e identificação</p>
          <div class="inline-edit-row ad-package-row">
            <label>Tipo de embalagem
              <select data-package-mode-input="${item.id}" data-original-value="${escapeAttr(item.package_mode || "factory")}">
                <option value="factory" ${(item.package_mode || "factory") === "factory" ? "selected" : ""}>Embalagem de fábrica</option>
                <option value="additional" ${item.package_mode === "additional" ? "selected" : ""}>Com proteção adicional</option>
              </select>
            </label>
            <label>EAN / UPC / GTIN <input type="text" inputmode="numeric" value="${escapeAttr(item.gtin || "")}" data-original-gtin="${escapeAttr(item.gtin || "")}" data-gtin-input="${item.id}" placeholder="Código universal" /></label>
            <label>Peso <span class="unit-field"><input type="text" inputmode="decimal" value="${escapeAttr(measureInputValue(item.package_weight))}" data-original-value="${escapeAttr(measureInputValue(item.package_weight))}" placeholder="0,6" data-weight-input="${item.id}" /><span>kg</span></span></label>
            <label>Altura <span class="unit-field"><input type="text" inputmode="decimal" value="${escapeAttr(measureInputValue(item.package_height))}" data-original-value="${escapeAttr(measureInputValue(item.package_height))}" placeholder="13" data-height-input="${item.id}" /><span>cm</span></span></label>
            <label>Largura <span class="unit-field"><input type="text" inputmode="decimal" value="${escapeAttr(measureInputValue(item.package_width))}" data-original-value="${escapeAttr(measureInputValue(item.package_width))}" placeholder="18" data-width-input="${item.id}" /><span>cm</span></span></label>
            <label>Comprimento <span class="unit-field"><input type="text" inputmode="decimal" value="${escapeAttr(measureInputValue(item.package_length))}" data-original-value="${escapeAttr(measureInputValue(item.package_length))}" placeholder="13" data-length-input="${item.id}" /><span>cm</span></span></label>
          </div>
          <div class="ad-actions">
            <button class="mini-button" data-save-ad="${item.id}">Salvar</button>
            ${normalizedMlStatus(item.meli_status) === "paused" || item.status === "paused"
              ? `<button class="mini-button success-button" data-activate-ad="${item.id}">Ativar</button>`
              : `<button class="mini-button danger-button" data-pause-ad="${item.id}">Pausar</button>`}
            ${item.official_source && item.shipping_logistic_type === "self_service"
              ? `<button class="mini-button warning-button" data-remove-flex="${item.id}">Remover Flex</button>`
              : item.official_source
                ? `<button class="mini-button success-button" data-activate-flex="${item.id}">Ativar Flex</button>`
                : ""}
            ${item.official_source && item.local_pick_up
              ? `<button class="mini-button warning-button" data-remove-pickup="${item.id}">Desativar retirada</button>`
              : item.official_source
                ? `<button class="mini-button success-button" data-activate-pickup="${item.id}">Ativar retirada</button>`
                : ""}
            <button class="mini-button schedule-price-button" type="button" data-schedule-price="${item.id}">Agendar preço</button>
            ${item.official_source ? `<button class="mini-button danger-button" type="button" data-delete-ad="${item.id}">Excluir anúncio</button>` : ""}
          </div>
        </div>
        ${priceScheduleHtml(item)}
        ${renderAdDescriptionEditor(item)}
        ${renderAdPictureEditor(item)}
        ${renderItemLog(item)}
      </div>
    </article>
  `).join("") + paginationHtml("adsPage", pageInfo) : `<div class="notice">Nenhum anúncio encontrado.</div>`;
  queueOfficialPriceRefresh(pageInfo.items);
  queueShippingCostRefresh(pageInfo.items);
  queueSaleFeeRefresh(pageInfo.items);
  queueIdentifierRefresh(pageInfo.items);
  updateBulkPriceBar();
  restoreListingAnchor(list, renderAnchor);
}

function renderAdDescriptionEditor(item) {
  const itemId = item.id || "";
  const open = state.openDescriptions.has(itemId);
  const cached = state.itemDescriptions[itemId];
  const value = cached?.value || "";
  const loading = cached?.loading;
  return `
    <details class="ad-description" data-description-details="${escapeAttr(itemId)}" ${open ? "open" : ""}>
      <summary data-load-description="${escapeAttr(itemId)}" data-account-id="${escapeAttr(item.account_id || "")}">Editar descrição</summary>
      <form class="ad-description-form" data-description-form="${escapeAttr(itemId)}" data-account-id="${escapeAttr(item.account_id || "")}">
        <textarea rows="9" maxlength="50000" data-description-text="${escapeAttr(itemId)}" placeholder="Descrição do anúncio" ${loading ? "disabled" : ""}>${escapeText(value)}</textarea>
        <div class="ad-description-actions">
          <small>${loading ? "Carregando descrição oficial..." : cached?.loaded ? "Descrição oficial carregada" : "Abra para carregar somente este anúncio"}</small>
          <button class="mini-button" type="submit" ${!cached?.loaded || loading ? "disabled" : ""}>Salvar descrição</button>
        </div>
      </form>
    </details>
  `;
}

function pictureSaveReferences(pictures) {
  if (!Array.isArray(pictures) || !pictures.length || pictures.length > 12) {
    throw new Error('Mantenha entre 1 e 12 fotos no anúncio.');
  }
  return pictures.map((picture, index) => {
    const id = String(picture?.id || '').trim();
    if (id) return {id};
    const source = String(picture?.source || picture?.secure_url || '').trim();
    if (/^https?:\/\//i.test(source)) return {source};
    throw new Error(`A foto ${index + 1} ainda não possui uma referência válida no Mercado Livre. Adicione essa foto novamente antes de salvar.`);
  });
}

function renderAdPictureEditor(item) {
  const itemId = item.id || "";
  const open = state.openPictures.has(itemId);
  const cached = state.itemPictures[itemId] || {};
  const editable = !isCatalogItem(item);
  const pictures = cached.pictures || [];
  return `
    <details class="ad-picture-editor" data-picture-details="${escapeAttr(itemId)}" ${open ? "open" : ""}>
      <summary data-load-pictures="${escapeAttr(itemId)}" data-account-id="${escapeAttr(item.account_id || "")}">${editable ? "Editar fotos" : "Ver fotos"}<small>${editable ? "Até 12 fotos, mínimo 500 x 500 px" : "Anúncios de catálogo são somente leitura"}</small></summary>
      <div class="ad-picture-editor-body">
        <div class="ad-picture-list" data-picture-list="${escapeAttr(itemId)}">
          ${cached.loading ? `<div class="notice">Carregando fotos oficiais...</div>` : pictures.map((picture, index) => `
            <article class="ad-picture-tile" data-picture-index="${index}">
              <img src="${escapeAttr(picture.preview || picture.secure_url || picture.source)}" alt="Foto ${index + 1}" />
              <span>${index + 1}</span>
              ${editable ? `<div><button type="button" data-picture-move="up" data-item-id="${escapeAttr(itemId)}" data-index="${index}" title="Mover para cima" ${index === 0 ? "disabled" : ""}>↑</button><button type="button" data-picture-move="down" data-item-id="${escapeAttr(itemId)}" data-index="${index}" title="Mover para baixo" ${index === pictures.length - 1 ? "disabled" : ""}>↓</button><button type="button" data-picture-remove data-item-id="${escapeAttr(itemId)}" data-index="${index}" title="Excluir foto">×</button></div>` : ""}
            </article>`).join("")}
        </div>
        ${cached.error ? `<div class="notice danger-notice">${escapeText(cached.error)}</div>` : ""}
        ${editable ? `<div class="ad-picture-actions">
          <label class="mini-button picture-upload-button">Adicionar fotos<input type="file" accept="image/jpeg,image/png" multiple data-picture-upload="${escapeAttr(itemId)}" data-account-id="${escapeAttr(item.account_id || "")}" /></label>
          <small>${pictures.length}/12 fotos</small>
          <button class="mini-button" type="button" data-save-pictures="item" data-item-id="${escapeAttr(itemId)}" data-account-id="${escapeAttr(item.account_id || "")}" ${!cached.loaded || cached.loading ? "disabled" : ""}>Salvar só neste anúncio</button>
          <button class="mini-button success-button" type="button" data-save-pictures="sku" data-item-id="${escapeAttr(itemId)}" data-account-id="${escapeAttr(item.account_id || "")}" ${!cached.loaded || cached.loading ? "disabled" : ""}>Salvar nos tradicionais do mesmo SKU</button>
        </div>` : ""}
      </div>
    </details>`;
}

function refreshAdPictureEditor(itemId) {
  const item = state.data.catalog.find((row) => row.id === itemId);
  const current = [...document.querySelectorAll("#ads-list [data-picture-details]")]
    .find((node) => node.dataset.pictureDetails === itemId);
  if (!item || !current) return;
  const topBefore = current.getBoundingClientRect().top;
  current.outerHTML = renderAdPictureEditor(item);
  const replacement = [...document.querySelectorAll("#ads-list [data-picture-details]")]
    .find((node) => node.dataset.pictureDetails === itemId);
  if (!replacement) return;
  const delta = replacement.getBoundingClientRect().top - topBefore;
  if (Math.abs(delta) > 1) window.scrollBy({ top: delta, left: 0, behavior: "auto" });
}

function reportPackageNumber(field, value) {
  const text = String(value || "").trim().toLowerCase();
  const match = text.match(/[-+]?\d[\d.,]*/);
  if (!match) return null;
  let number = parseLocalizedNumber(match[0]);
  if (!Number.isFinite(number)) return null;
  if (field === "package_weight") {
    if (/\bmg\b/.test(text)) number /= 1000000;
    else if (/\b(g|gr|grama|gramas)\b/.test(text) && !/\bkg\b/.test(text)) number /= 1000;
  } else if (/\bmm\b/.test(text)) number /= 10;
  else if (/\b(m|metro|metros)\b/.test(text) && !/\bcm\b/.test(text)) number *= 100;
  return Math.round(number * 1000) / 1000;
}

function reportPackageSignature(item) {
  return ["package_weight", "package_height", "package_width", "package_length"]
    .map((field) => reportPackageNumber(field, item[field]))
    .map((value) => value === null ? "?" : String(value)).join("|");
}

function reportGtinSignature(value) {
  return [...new Set(String(value || "").split(/[,;|\s]+/).map((part) => part.replace(/\D/g, "")).filter(Boolean))]
    .sort().join("|");
}

function renderEqualizationReports() {
  const container = document.querySelector("#equalization-report");
  if (!container) return;
  const summary = document.querySelector("#equalization-summary");
  const mediaActions = document.querySelector("#equalization-media-actions");
  if (!state.equalizationType || !state.equalizationReady) {
    if (summary) summary.innerHTML = "";
    if (mediaActions) mediaActions.hidden = true;
    container.innerHTML = `<div class="notice">Selecione o relatório e clique em “Consultar relatório”. Nenhuma análise pesada será iniciada antes disso.</div>`;
    return;
  }
  if (!state.catalogLoaded) {
    container.innerHTML = `<div class="notice">Carregando os anúncios para comparar as contas...</div>`;
    loadCatalogInBackground();
    return;
  }
  const accounts = connectedAccounts().map((account) => account.nickname).filter(Boolean);
  setOptions("#equalization-account-filter", ["all", ...accounts], state.equalizationAccount, "Todas as contas");
  const clipsAction = document.querySelector("#refresh-clips-report");
  const photosAction = document.querySelector("#refresh-photos-report");
  const descriptionsAction = document.querySelector("#refresh-descriptions-report");
  const mediaHelp = document.querySelector("#equalization-media-help");
  const isClipsReport = state.equalizationType === "missing_clips";
  const isPhotosReport = state.equalizationType === "photo_coverage";
  const isDescriptionsReport = state.equalizationType === "missing_description";
  if (mediaActions) mediaActions.hidden = !isClipsReport && !isPhotosReport && !isDescriptionsReport;
  if (clipsAction) clipsAction.hidden = !isClipsReport;
  if (photosAction) photosAction.hidden = !isPhotosReport;
  if (descriptionsAction) descriptionsAction.hidden = !isDescriptionsReport;
  if (mediaHelp) mediaHelp.textContent = isClipsReport
    ? "Confere as pendências de Clips diretamente na qualidade de cada anúncio."
    : isPhotosReport ? "Preenche em segundo plano a contagem oficial dos anúncios ainda não conferidos."
      : isDescriptionsReport ? "Confere sob demanda a descrição oficial de cada anúncio filtrado." : "";
  const sourceItems = (state.data.catalog || []).filter((item) => {
    const account = item.account || "";
    const sku = String(item.sku || "").trim().toUpperCase();
    const status = String(item.meli_status || "").toLowerCase() === "inactive" ? "paused" : String(item.meli_status || "").toLowerCase();
    return accounts.includes(account) && sku && sku !== "-"
      && (state.equalizationAccount === "all" || account === state.equalizationAccount)
      && (state.equalizationStatus === "all" || status === state.equalizationStatus)
      && (state.equalizationModality === "all" || (state.equalizationModality === "catalog" ? isCatalogItem(item) : !isCatalogItem(item)));
  });
  const mediaModes = new Set(["package_discrepancy", "gtin_discrepancy", "missing_clips", "photo_coverage", "missing_description"]);
  if (mediaModes.has(state.equalizationType)) {
    const bySku = new Map();
    sourceItems.forEach((item) => {
      const sku = String(item.sku || "").trim().toUpperCase();
      if (!bySku.has(sku)) bySku.set(sku, []);
      bySku.get(sku).push(item);
    });
    let rows = [];
    if (["package_discrepancy", "gtin_discrepancy"].includes(state.equalizationType)) {
      const signature = state.equalizationType === "package_discrepancy"
        ? reportPackageSignature : (item) => reportGtinSignature(item.gtin);
      bySku.forEach((items, sku) => {
        const signatures = new Set(items.map(signature));
        if (items.length < 2 || signatures.size < 2) return;
        items.forEach((item) => rows.push({ ...item, sku, distinctValues: signatures.size }));
      });
    } else if (state.equalizationType === "photo_coverage") {
      rows = sourceItems.filter((item) => Number.isFinite(Number(item.picture_count)) && Number(item.picture_count) < 12);
    } else if (state.equalizationType === "missing_description") {
      rows = sourceItems.filter((item) => item.description_status === "missing");
    } else {
      rows = sourceItems.filter((item) => item.clips_status === "missing");
    }
    const search = state.equalizationSearch.trim().toLowerCase();
    if (search) rows = rows.filter((row) => `${row.sku} ${row.title || ""} ${row.account || ""} ${row.id || ""}`.toLowerCase().includes(search));
    rows.sort((a, b) => `${a.sku}|${a.account}|${a.id}`.localeCompare(`${b.sku}|${b.account}|${b.id}`, "pt-BR"));
    const pageInfo = paginate(rows, state.equalizationPage, state.equalizationPageSize);
    state.equalizationPage = pageInfo.current;
    const missingClips = sourceItems.filter((item) => item.clips_status === "missing").length;
    const presentClips = sourceItems.filter((item) => item.clips_status === "present").length;
    const checkedClips = missingClips + presentClips;
    const unknownClips = sourceItems.filter((item) => item.clips_status === "not_exposed").length;
    const failedClips = sourceItems.filter((item) => item.clips_status === "unavailable").length;
    const clipFailures = sourceItems
      .filter((item) => item.clips_status === "unavailable")
      .reduce((counts, item) => {
        const kind = item.clips_error_kind || "other";
        counts[kind] = (counts[kind] || 0) + 1;
        return counts;
      }, {});
    const transientClipFailures = ["rate_limit", "meli_unstable", "timeout", "network"]
      .reduce((total, kind) => total + (clipFailures[kind] || 0), 0);
    const accessClipFailures = ["auth", "permission", "account"]
      .reduce((total, kind) => total + (clipFailures[kind] || 0), 0);
    const unknownPhotos = sourceItems.filter((item) => item.picture_count === null || item.picture_count === undefined).length;
    const missingDescriptions = sourceItems.filter((item) => item.description_status === "missing").length;
    const presentDescriptions = sourceItems.filter((item) => item.description_status === "present").length;
    const unavailableDescriptions = sourceItems.filter((item) => item.description_status === "unavailable").length;
    const checkedDescriptions = missingDescriptions + presentDescriptions;
    const unknownDescriptions = Math.max(0, sourceItems.length - checkedDescriptions - unavailableDescriptions);
    const summary = document.querySelector("#equalization-summary");
    const objective = state.equalizationType === "package_discrepancy" ? "Padronizar medidas e peso"
      : state.equalizationType === "gtin_discrepancy" ? "Padronizar códigos universais"
        : state.equalizationType === "missing_clips" ? "Completar Clips confirmados como pendentes"
          : state.equalizationType === "missing_description" ? "Preencher descrições ausentes"
          : "Completar 12 fotos por anúncio";
    if (summary) summary.innerHTML = `
      <div><span>Ocorrências encontradas</span><strong>${rows.length.toLocaleString("pt-BR")}</strong></div>
      <div><span>Anúncios analisados</span><strong>${sourceItems.length.toLocaleString("pt-BR")}</strong></div>
      <div class="inventory-value"><span>Objetivo</span><strong>${objective}</strong></div>
      ${state.equalizationType === "missing_clips" ? `<div><span>Clips conferidos pela API</span><strong>${checkedClips.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "missing_clips" && unknownClips ? `<div><span>ML não gerou diagnóstico</span><strong>${unknownClips.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "missing_clips" && failedClips ? `<div><span>Consultas não concluídas</span><strong>${failedClips.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "missing_clips" && transientClipFailures ? `<div><span>Limite ou instabilidade</span><strong>${transientClipFailures.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "missing_clips" && accessClipFailures ? `<div><span>OAuth ou permissão</span><strong>${accessClipFailures.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "photo_coverage" && unknownPhotos ? `<div><span>Aguardando sincronização de fotos</span><strong>${unknownPhotos.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "missing_description" ? `<div><span>Descrições conferidas</span><strong>${checkedDescriptions.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "missing_description" && unavailableDescriptions ? `<div><span>Consultas não concluídas</span><strong>${unavailableDescriptions.toLocaleString("pt-BR")}</strong></div>` : ""}
      ${state.equalizationType === "missing_description" && unknownDescriptions ? `<div><span>Aguardando conferência</span><strong>${unknownDescriptions.toLocaleString("pt-BR")}</strong></div>` : ""}`;
    if (!rows.length) {
      let text = "Nenhuma ocorrência encontrada com estes filtros.";
      let noticeClass = "success-notice";
      if (state.equalizationType === "missing_clips" && !checkedClips && !unknownClips && !failedClips) {
        text = "Clique em Conferir Clips na API oficial para iniciar a verificação dos anúncios filtrados.";
      } else if (state.equalizationType === "missing_clips" && (unknownClips || failedClips)) {
        const parts = [];
        if (unknownClips) parts.push(`${unknownClips.toLocaleString("pt-BR")} sem diagnóstico gerado pelo Mercado Livre`);
        if (transientClipFailures) parts.push(`${transientClipFailures.toLocaleString("pt-BR")} com limite ou instabilidade temporária`);
        if (accessClipFailures) parts.push(`${accessClipFailures.toLocaleString("pt-BR")} com OAuth ou permissão pendente`);
        const otherFailures = Math.max(0, failedClips - transientClipFailures - accessClipFailures);
        if (otherFailures) parts.push(`${otherFailures.toLocaleString("pt-BR")} com outra falha`);
        text = `Cobertura ainda não conclusiva: ${parts.join("; ")}. O botão repete as consultas recuperáveis; ausência de diagnóstico oficial não é tratada como Clip existente nem como Clip ausente.`;
        noticeClass = "warning-notice";
      } else if (state.equalizationType === "missing_description" && !checkedDescriptions && !unavailableDescriptions) {
        text = "Clique em Conferir descrições na API oficial para iniciar a verificação dos anúncios filtrados.";
      } else if (state.equalizationType === "missing_description" && (unknownDescriptions || unavailableDescriptions)) {
        text = `A conferência ainda não foi conclusiva para ${(unknownDescriptions + unavailableDescriptions).toLocaleString("pt-BR")} anúncio(s). Execute novamente para concluir consultas temporariamente indisponíveis.`;
        noticeClass = "warning-notice";
      }
      container.innerHTML = `<div class="notice ${noticeClass}">${text}</div>`;
      return;
    }
    let headings = "";
    let cells = () => "";
    if (state.equalizationType === "package_discrepancy") {
      headings = "<th>SKU</th><th>Produto</th><th>Conta</th><th>Anúncio ML</th><th>Peso</th><th>Altura</th><th>Largura</th><th>Comprimento</th>";
      cells = (row) => `<td><strong>${escapeText(row.sku)}</strong></td><td>${escapeText(row.title || "-")}</td><td>${escapeText(row.account || "-")}</td><td>${escapeText(row.id || "-")}</td><td>${escapeText(row.package_weight || "Não informado")}</td><td>${escapeText(row.package_height || "Não informado")}</td><td>${escapeText(row.package_width || "Não informado")}</td><td>${escapeText(row.package_length || "Não informado")}</td>`;
    } else if (state.equalizationType === "gtin_discrepancy") {
      headings = "<th>SKU</th><th>Produto</th><th>Conta</th><th>Anúncio ML</th><th>EAN / UPC / GTIN</th>";
      cells = (row) => `<td><strong>${escapeText(row.sku)}</strong></td><td>${escapeText(row.title || "-")}</td><td>${escapeText(row.account || "-")}</td><td>${escapeText(row.id || "-")}</td><td><span class="${row.gtin ? "report-ok" : "report-missing"}">${escapeText(row.gtin || "Não informado")}</span></td>`;
    } else if (state.equalizationType === "photo_coverage") {
      headings = "<th>SKU</th><th>Produto</th><th>Conta</th><th>Anúncio ML</th><th>Fotos atuais</th><th>Faltam para 12</th>";
      cells = (row) => `<td><strong>${escapeText(row.sku)}</strong></td><td>${escapeText(row.title || "-")}</td><td>${escapeText(row.account || "-")}</td><td>${escapeText(row.id || "-")}</td><td>${Number(row.picture_count)}</td><td><span class="report-missing">${12 - Number(row.picture_count)}</span></td>`;
    } else if (state.equalizationType === "missing_description") {
      headings = "<th>SKU</th><th>Produto</th><th>Conta</th><th>Anúncio ML</th><th>Situação</th><th>Conferido em</th>";
      cells = (row) => `<td><strong>${escapeText(row.sku)}</strong></td><td>${escapeText(row.title || "-")}</td><td>${escapeText(row.account || "-")}</td><td>${escapeText(row.id || "-")}</td><td><span class="report-missing">Sem descrição</span></td><td>${escapeText(formatDateBR(row.description_checked_at) || "-")}</td>`;
    } else {
      headings = "<th>SKU</th><th>Produto</th><th>Conta</th><th>Anúncio ML</th><th>Situação</th><th>Conferido em</th>";
      cells = (row) => `<td><strong>${escapeText(row.sku)}</strong></td><td>${escapeText(row.title || "-")}</td><td>${escapeText(row.account || "-")}</td><td>${escapeText(row.id || "-")}</td><td><span class="report-missing">Clip pendente confirmado</span></td><td>${escapeText(formatDateBR(row.clips_checked_at) || "-")}</td>`;
    }
    container.innerHTML = `${paginationHtml("equalizationPage", pageInfo)}<div class="equalization-table-wrap"><table class="equalization-table"><thead><tr>${headings}</tr></thead><tbody>${pageInfo.items.map((row) => `<tr>${cells(row)}</tr>`).join("")}</tbody></table></div>${paginationHtml("equalizationPage", pageInfo)}`;
    return;
  }
  const matrix = new Map();
  for (const item of state.data.catalog || []) {
    const mlStatus = String(item.meli_status || "").toLowerCase();
    if (state.equalizationStatus !== "all" && mlStatus !== state.equalizationStatus) continue;
    const sku = String(item.sku || "").trim().toUpperCase();
    if (!sku || sku === "-") continue;
    const account = item.account || "";
    if (!accounts.includes(account)) continue;
    const key = `${account}\u0000${sku}`;
    if (!matrix.has(key)) matrix.set(key, { account, sku, title: item.title || "", classic: false, premium: false, items: [] });
    const row = matrix.get(key);
    row.classic ||= item.listing_type_id === "gold_special";
    row.premium ||= item.listing_type_id === "gold_pro";
    row.items.push(item.id);
  }

  let rows = [];
  if (state.equalizationType === "listing_type_gap") {
    rows = [...matrix.values()]
      .filter((row) => row.classic !== row.premium)
      .filter((row) => state.equalizationAccount === "all" || row.account === state.equalizationAccount)
      .map((row) => ({
        ...row,
        present: row.classic ? "Clássico" : "Premium",
        missing: row.classic ? "Premium" : "Clássico",
      }));
  } else {
    const bySku = new Map();
    for (const row of matrix.values()) {
      if (!bySku.has(row.sku)) bySku.set(row.sku, { sku: row.sku, title: row.title, presentAccounts: [], missingAccounts: [] });
      bySku.get(row.sku).presentAccounts.push(row.account);
    }
    rows = [...bySku.values()].map((row) => ({
      ...row,
      missingAccounts: accounts.filter((account) => !row.presentAccounts.includes(account)),
    })).filter((row) => row.missingAccounts.length)
      .filter((row) => state.equalizationAccount === "all" || row.presentAccounts.includes(state.equalizationAccount));
  }
  const search = state.equalizationSearch.trim().toLowerCase();
  if (search) rows = rows.filter((row) => `${row.sku} ${row.title} ${row.account || ""} ${(row.presentAccounts || []).join(" ")} ${(row.missingAccounts || []).join(" ")}`.toLowerCase().includes(search));
  rows.sort((a, b) => String(a.sku).localeCompare(String(b.sku), "pt-BR"));
  const pageInfo = paginate(rows, state.equalizationPage, state.equalizationPageSize);
  state.equalizationPage = pageInfo.current;
  if (summary) summary.innerHTML = `
    <div><span>Inconsistências encontradas</span><strong>${rows.length.toLocaleString("pt-BR")}</strong></div>
    <div><span>Contas comparadas</span><strong>${accounts.length}</strong></div>
    <div class="inventory-value"><span>Objetivo</span><strong>Equalizar anúncios por SKU</strong></div>
  `;
  if (!rows.length) {
    container.innerHTML = `<div class="notice success-notice">Nenhuma diferença encontrada com estes filtros.</div>`;
    return;
  }
  container.innerHTML = `${paginationHtml("equalizationPage", pageInfo)}
    <div class="equalization-table-wrap"><table class="equalization-table">
      <thead><tr><th>SKU</th><th>Produto</th>${state.equalizationType === "listing_type_gap" ? "<th>Conta</th><th>Possui</th><th>Falta criar</th>" : "<th>Presente em</th><th>Ausente em</th>"}</tr></thead>
      <tbody>${pageInfo.items.map((row) => `
        <tr>
          <td><strong>${escapeText(row.sku)}</strong></td>
          <td>${escapeText(row.title || "-")}</td>
          ${state.equalizationType === "listing_type_gap"
            ? `<td>${escapeText(row.account)}</td><td><span class="report-ok">${row.present}</span></td><td><span class="report-missing">${row.missing}</span></td>`
            : `<td>${escapeText(row.presentAccounts.join(", "))}</td><td><span class="report-missing">${escapeText(row.missingAccounts.join(", "))}</span></td>`}
        </tr>`).join("")}</tbody>
    </table></div>${paginationHtml("equalizationPage", pageInfo)}`;
}

function shippingCostLabel(item) {
  if (state.shippingPendingIds?.has(item.id)) return "Consultando frete...";
  if (item.shipping_cost_status === "error") return "Consulta indisponível · nova tentativa agendada";
  if (item.shipping_cost_status === "not_available") return "Cotação não informada pelo Mercado Livre";
  if (item.shipping_cost_status === "ok" && item.shipping_cost != null && item.shipping_cost !== "") return money.format(Number(item.shipping_cost));
  if ((state.shippingRetryAfter?.[item.id] || 0) > Date.now()) return "Consulta pendente · nova tentativa agendada";
  return "Aguardando consulta de frete";
}

function shippingCostFact(item) {
  return fact("Frete estimado ML", shippingCostLabel(item)).replace('<button ', `<button data-shipping-item="${escapeAttr(item.id)}" `);
}

function updateShippingCostFacts() {
  const catalog = new Map((state.data?.catalog || []).map(item => [item.id, item]));
  document.querySelectorAll('[data-shipping-item]').forEach(node => {
    const item = catalog.get(node.dataset.shippingItem);
    if (!item) return;
    const label = shippingCostLabel(item);
    node.querySelector('strong').textContent = label;
    node.dataset.copy = label;
    node.title = item.shipping_cost_error || 'Copiar Frete estimado ML';
  });
}

function saleFeeLabel(item) {
  if (item.sale_fee_status === "ok" && item.sale_fee_amount !== null && item.sale_fee_amount !== undefined) {
    return money.format(Number(item.sale_fee_amount || 0));
  }
  if (item.sale_fee_status === "error") return "Reconsulta automática agendada";
  if (item.sale_fee_status === "not_available") return "Nova consulta programada";
  return "Calculando...";
}

function netSaleLabel(item) {
  const value = itemCommercialValues(item).net;
  return value === null ? "Aguardando tarifa" : money.format(value);
}

function officialPriceNeedsRefresh(item) {
  if (!item?.official_source || !item?.id) return false;
  if (item.price_source === "manual_update") {
    const manuallyUpdated = new Date(String(item.item_data_checked_at || item.updated_at || "").replace(" ", "T"));
    if (!Number.isNaN(manuallyUpdated.getTime()) && Date.now() - manuallyUpdated.getTime() < 5 * 60 * 1000) {
      return false;
    }
  }
  const checked = new Date(String(item.sale_price_checked_at || "").replace(" ", "T"));
  if (Number.isNaN(checked.getTime())) return true;
  return Date.now() - checked.getTime() > 5 * 60 * 1000;
}

async function queueOfficialPriceRefresh(items) {
  if (state.pricesLoading || !["anuncios", "catalogo"].includes(state.route)) return;
  const itemIds = (items || []).filter(officialPriceNeedsRefresh).slice(0, 100).map((item) => item.id);
  if (!itemIds.length) return;
  state.pricesLoading = true;
  let changed = false;
  try {
    const queued = await api("/api/meli/prices/refresh", {
      method: "POST",
      body: JSON.stringify({ item_ids: itemIds }),
    });
    const result = await waitForAsyncOperation(queued);
    const updates = new Map((result.items || [])
      .filter((item) => item.result_status === "updated" && item.id)
      .map((item) => [item.id, item]));
    changed = updates.size > 0;
    state.data.catalog = state.data.catalog.map((item) => updates.has(item.id)
      ? { ...item, ...updates.get(item.id) }
      : item);
  } catch (_) {
    // A varredura automática fará uma nova tentativa sem interromper a operação manual.
  } finally {
    state.pricesLoading = false;
    if (changed) refreshListingOnlyWhenAtTop();
  }
}

function saleFeeNeedsRefresh(item) {
  if (!item.official_source || !item.listing_type_id) return false;
  const expectedBasis = [
    item.site_id || "MLB",
    Math.max(0, Number(item.price) || 0).toFixed(2),
    item.listing_type_id || "",
    item.category_id || "",
  ].join("|");
  if (item.sale_fee_status === "ok" && item.sale_fee_amount !== null && item.sale_fee_amount !== undefined) {
    return Boolean(item.sale_fee_basis && item.sale_fee_basis !== expectedBasis);
  }
  if (item.sale_fee_basis && item.sale_fee_basis !== expectedBasis) return true;
  if (!item.sale_fee_basis) return true;
  const raw = String(item.sale_fee_updated_at || "").replace(" ", "T");
  const updated = new Date(raw);
  if (Number.isNaN(updated.getTime())) return true;
  const ttl = item.sale_fee_status === "error" ? 15 * 60 * 1000
    : item.sale_fee_status === "not_available" ? 6 * 60 * 60 * 1000
      : 30 * 60 * 1000;
  return Date.now() - updated.getTime() > ttl;
}

async function queueSaleFeeRefresh(items) {
  if (state.saleFeesLoading || state.pricesLoading || !["anuncios", "catalogo"].includes(state.route)) return;
  const itemIds = (items || []).filter(saleFeeNeedsRefresh).slice(0, 15).map((item) => item.id);
  if (!itemIds.length) return;
  state.saleFeesLoading = true;
  let changed = false;
  try {
    const queued = await api("/api/meli/sale-fees/refresh", {
      method: "POST",
      body: JSON.stringify({ item_ids: itemIds }),
    });
    const result = await waitForAsyncOperation(queued);
    const updates = new Map((result.items || []).map((item) => [item.id, item]));
    changed = updates.size > 0;
    state.data.catalog = state.data.catalog.map((item) => updates.has(item.id) ? { ...item, ...updates.get(item.id) } : item);
  } catch (error) {
    showToast(error.message || "Não foi possível consultar as tarifas de venda.", "error");
  } finally {
    state.saleFeesLoading = false;
    if (changed) refreshListingOnlyWhenAtTop();
  }
}

function updateBulkPriceBar() {
  const root = document.querySelector("#ads-bulk-price");
  if (!root) return;
  const count = state.adsSelectedIds.size;
  const label = root.querySelector("[data-bulk-selected-count]");
  const button = root.querySelector("[data-apply-bulk-price]");
  const availabilityButton = root.querySelector("[data-apply-bulk-availability]");
  const flexButton = root.querySelector("[data-bulk-remove-flex]");
  const activateFlexButton = root.querySelector("[data-bulk-activate-flex]");
  const removePickupButton = root.querySelector("[data-bulk-remove-pickup]");
  const activatePickupButton = root.querySelector("[data-bulk-activate-pickup]");
  const deleteButton = root.querySelector("[data-bulk-delete-ads]");
  if (label) label.textContent = count;
  if (button) button.disabled = count === 0;
  if (availabilityButton) availabilityButton.disabled = count === 0;
  if (flexButton) flexButton.disabled = count === 0;
  if (activateFlexButton) activateFlexButton.disabled = count === 0;
  if (removePickupButton) removePickupButton.disabled = count === 0;
  if (activatePickupButton) activatePickupButton.disabled = count === 0;
  if (deleteButton) deleteButton.disabled = count === 0;
  renderBulkPriceProgress();
}

function resetBulkPriceControls(root) {
  const mode = root?.querySelector("[data-bulk-price-mode]");
  const value = root?.querySelector("[data-bulk-price-value]");
  if (mode) mode.value = "fixed";
  if (value) value.value = "";
}

let bulkSuccessTimer = null;
let bulkSuccessSnapshot = null;
function bulkPriceLabel(value) {
  if (value == null || value === "") return "Preço confirmado; consulte o anúncio";
  const parsed = typeof value === "number" ? value : Number(String(value).replace(/R\$|\s/g, "").replace(/\.(?=\d{3}(?:\D|$))/g, "").replace(",", "."));
  return Number.isFinite(parsed) ? money.format(parsed) : "Preço confirmado; consulte o anúncio";
}
function renderBulkPriceProgress() {
  const candidate = state.bulkPriceProgress;
  if (candidate?.status === "completed" && !candidate.failed && bulkSuccessSnapshot !== candidate) {
    clearTimeout(bulkSuccessTimer);
    bulkSuccessSnapshot = candidate;
    bulkSuccessTimer = setTimeout(() => {
      if (state.bulkPriceProgress === candidate) { state.bulkPriceProgress = null; renderBulkPriceProgress(); }
    }, 5000);
  }

  const root = document.querySelector("[data-bulk-price-progress]");
  if (!root) return;
  const progress = state.bulkPriceProgress;
  root.hidden = !progress;
  if (!progress) return;
  const percent = Math.max(0, Math.min(100, Number(progress.percent || 0)));
  const completed = Number(progress.completed || 0);
  const total = Number(progress.total || 0);
  const title = root.querySelector("[data-bulk-progress-title]");
  const count = root.querySelector("[data-bulk-progress-count]");
  const bar = root.querySelector("[data-bulk-progress-bar]");
  const message = root.querySelector("[data-bulk-progress-message]");
  const results = root.querySelector("[data-bulk-result-list]");
  root.dataset.status = progress.status || "running";
  if (title) title.textContent = progress.status === "completed"
    ? progress.failed ? "Alteração concluída com pendências" : "Alteração concluída com sucesso"
    : progress.status === "error" ? "Alteração interrompida"
      : progress.status === "queued" ? "Na fila · começa automaticamente"
          : progress.operation === "availability" ? "Atualizando disponibilidade"
            : progress.operation === "flex_activate" ? "Ativando Mercado Envios Flex"
        : ["flex", "flex_remove"].includes(progress.operation) ? "Removendo Mercado Envios Flex"
          : "Atualizando preços";
  if (count) count.textContent = total ? `${completed} de ${total} · ${percent.toLocaleString("pt-BR")}%` : "";
  if (bar) bar.style.width = `${percent}%`;
  if (message) message.textContent = progress.message || "";
  if (results) {
    results.innerHTML = (progress.results || []).slice(0, 30).map((item) => `
      <span class="${item.status === "updated" ? "bulk-result-ok" : "bulk-result-error"}">
        <b>${item.status === "updated" ? "✓" : "!"}</b>
        ${escapeText(item.item_id || "Anúncio")}${item.status === "updated"
          ? progress.operation === "availability" ? ` · ${Number(item.manufacturing_time || 0) ? `${Number(item.manufacturing_time)} dias` : "Disponibilidade imediata"}`
            : progress.operation === "flex_activate" ? " · Flex ativado"
            : ["flex", "flex_remove"].includes(progress.operation) ? " · Flex removido"
              : progress.operation === "delete" ? " · Excluído" : progress.operation === "pickup_activate" ? " · Retirada ativada" : progress.operation === "pickup_remove" ? " · Retirada desativada" : ` · ${bulkPriceLabel(item.price ?? item.new_price ?? item.updated_price)}`
          : item.status === "ignored" ? ` · ${escapeText(item.message || "Sem alteração")}` : ` · ${escapeText(item.error || "Falhou")}`}
      </span>`).join("");
  }
}

function shippingCostNeedsRefresh(item) {
  if (!item.official_source || !item.id) return false;
  if ((state.shippingRetryAfter?.[item.id] || 0) > Date.now()) return false;
  if (item.shipping_cost_basis && item.shipping_cost_status === 'ok' && item.shipping_cost != null && item.shipping_cost !== '') return false;
  if (!item.shipping_cost_basis) return true;
  const updated = new Date(String(item.shipping_cost_updated_at || '').replace(' ', 'T'));
  if (Number.isNaN(updated.getTime())) return true;
  const ttl = item.shipping_cost_status === 'not_available' ? 6 * 60 * 60 * 1000 : item.shipping_cost_status === 'error' ? 15 * 60 * 1000 : 0;
  return Date.now() - updated.getTime() >= ttl;
}

async function queueShippingCostRefresh(items) {
  if (state.shippingCostsLoading || !["anuncios", "catalogo"].includes(state.route)) return;
  const current = new Map((state.data?.catalog || []).map(item => [item.id, item]));
  const candidates = (items || []).map(item => current.get(item.id) || item);
  const itemIds = [...new Set(candidates.filter(shippingCostNeedsRefresh).slice(0, 5).map(item => item.id))];
  if (!itemIds.length) return;
  state.shippingCostsLoading = true;
  state.shippingPendingIds = new Set(itemIds);
  state.shippingRetryAfter ||= {};
  updateShippingCostFacts();
  try {
    const queued = await api("/api/meli/shipping-costs/refresh", {
      method: "POST", retryPrompt:false, manualProgress:false, timeoutMs:30000,
      body: JSON.stringify({ item_ids: itemIds }),
    });
    const result = await waitForAsyncOperation(queued, undefined, 180000);
    const updates = new Map((result.items || []).map(item => [item.id, item]));
    state.data.catalog = state.data.catalog.map(item => updates.has(item.id) ? { ...item, ...updates.get(item.id) } : item);
    itemIds.forEach(id => { state.shippingRetryAfter[id] = Date.now() + 15 * 60 * 1000; });
  } catch (error) {
    itemIds.forEach(id => { state.shippingRetryAfter[id] = Date.now() + 15 * 60 * 1000; });
    showToast(error.message || "Não foi possível consultar o frete dos anúncios.", "error");
  } finally {
    state.shippingCostsLoading = false;
    state.shippingPendingIds = new Set();
    updateShippingCostFacts();
    // Drain the remaining visible batch without scrolling or rebuilding editable cards.
    window.setTimeout(() => queueShippingCostRefresh(candidates), 250);
  }
}

function identifierNeedsRefresh(item) {
  if (!item.official_source || item.gtin) return false;
  const raw = String(item.gtin_updated_at || "").replace(" ", "T");
  const updated = new Date(raw);
  if (Number.isNaN(updated.getTime())) return true;
  const age = Date.now() - updated.getTime();
  return age > (item.gtin_status === "error" ? 30 * 60 * 1000 : 24 * 60 * 60 * 1000);
}

async function queueIdentifierRefresh(items) {
  if (state.identifiersLoading || state.route !== "anuncios") return;
  const itemIds = (items || []).filter(identifierNeedsRefresh).slice(0, 15).map((item) => item.id);
  if (!itemIds.length) return;
  state.identifiersLoading = true;
  let changed = false;
  try {
    const queued = await api("/api/meli/identifiers/refresh", {
      method: "POST",
      body: JSON.stringify({ item_ids: itemIds }),
    });
    const result = await waitForAsyncOperation(queued);
    const updates = new Map((result.items || []).map((item) => [item.id, item]));
    changed = updates.size > 0;
    state.data.catalog = state.data.catalog.map((item) => updates.has(item.id) ? { ...item, ...updates.get(item.id) } : item);
  } catch (_) {
    // A consulta volta a ser tentada após o intervalo de erro sem interromper a gestão dos anúncios.
  } finally {
    state.identifiersLoading = false;
    if (changed) refreshListingOnlyWhenAtTop();
  }
}

function isCatalogListing(item) {
  return item.catalog_listing === true;
}

function isCatalogItem(item) {
  return isCatalogListing(item);
}

function measureInputValue(value) {
  const match = String(value || "").match(/[\d.,]+/);
  return match ? match[0] : "";
}

function renderItemLog(item) {
  const logs = (state.data.item_logs || []).filter((log) => log.item_id === item.id).slice(0, 6);
  return `
    <details class="item-log">
      <summary>Log do anúncio</summary>
      <div class="item-log-list">
        ${logs.length ? logs.map((log) => `
          <article>
            <strong>${log.action}</strong>
            <span>${formatDateBR(log.created_at)} · ${log.user || "Sistema"}</span>
            <p>${formatLogChanges(log)}</p>
          </article>
        `).join("") : `<div class="notice">Nenhuma alteração registrada ainda. Quando houver venda sincronizada, o log poderá registrar a baixa de estoque com o ID da venda.</div>`}
      </div>
    </details>
  `;
}

function formatLogChanges(log) {
  if (log.sale_id) return `Estoque reduzido por venda ${log.sale_id}.`;
  const changes = log.changes || {};
  const parts = [];
  if (changes.price) parts.push(`Preço: ${money.format(Number(changes.price.from || 0))} -> ${money.format(Number(changes.price.to || 0))}`);
  if (changes.stock) parts.push(`Estoque: ${changes.stock.from} -> ${changes.stock.to}`);
  if (changes.status) parts.push(`Status: ${changes.status.from || "-"} -> ${changes.status.to || "-"}`);
  if (changes.title) parts.push("Título alterado");
  if (changes.gtin) parts.push(`EAN/UPC/GTIN: ${changes.gtin.from || "-"} -> ${changes.gtin.to || "-"}`);
  return parts.join(" · ") || "Alteração registrada.";
}

function renderAlerts() {
  const list = document.querySelector("#alerts-list");
  const alerts = filterAlerts(state.data.alerts || []);
  const pageInfo = paginate(alerts, state.alertsPage);
  state.alertsPage = pageInfo.current;
  list.innerHTML = alerts.length ? paginationHtml("alertsPage", pageInfo) + pageInfo.items
    .map(
      (alert) => `
        <article class="alert-item ${alert.severity} ${alert.read ? "read" : ""}">
          <div class="alert-top">
            <strong>${escapeText(alert.title)}</strong>
            <button class="mini-button" data-alert="${alert.id}">${alert.read ? "Lido" : "Marcar lido"}</button>
          </div>
          <p>${escapeText(alert.message)}</p>
          <div class="chip-row alert-chips">
            ${copyChip("Conta", alert.account || "-")}
            ${alert.item_id ? copyChip("MLB", alert.item_id) : ""}
            ${alert.sku ? copyChip("SKU", alert.sku) : ""}
            ${copyChip("Data", formatDateBR(alert.created_at))}
          </div>
          <small>${(alert.channel || []).join(", ")}</small>
        </article>
      `
    )
    .join("") + paginationHtml("alertsPage", pageInfo) : `<div class="notice">Nenhum alerta encontrado neste filtro.</div>`;
}

function filterAlerts(alerts) {
  return alerts.filter((alert) => {
    const typeOk = state.alertType === "all" || alert.type === state.alertType;
    const periodOk = isDateInPeriod(alert.created_at, state.alertPeriod, state.alertCustomDate);
    return typeOk && periodOk;
  });
}

function renderAccounts() {
  const list = document.querySelector("#accounts-list");
  const feedback = document.querySelector("#account-feedback");
  const issues = state.meta?.meli?.oauth_issues || [];
  const oauthStatus = routeParams().get("oauth");
  const oauthEditable = canManageOAuth();
  const diagnostics = oauthEditable
    ? (issues.length
      ? `<div class="notice danger-notice"><strong>OAuth ainda não está pronto</strong><p>${issues.join(", ")}. Salve as credenciais abaixo. O Redirect URI precisa ser exatamente igual ao cadastrado no Mercado Livre.</p></div>`
      : `<div class="notice success-notice"><strong>OAuth configurado</strong><p>O botão de conexão usa o Login oficial. Se o Mercado Livre não mostrar a tela de login, ele está aproveitando a sessão já aberta no navegador; saia da conta atual no Mercado Livre ou abra uma janela anônima com a outra loja.</p><code>${state.meta.meli.redirect_uri}</code></div>`)
    : "";
  if (feedback && !feedback.dataset.locked) {
    if (oauthStatus === "updated") {
      feedback.innerHTML = `<div class="notice"><strong>Mesma conta reconectada</strong><p>O Mercado Livre aproveitou a sessão já aberta neste navegador e renovou a autorização da conta atual. Para conectar outra loja, saia da conta atual no Mercado Livre ou use uma janela anônima logada na outra conta.</p></div>`;
    } else if (oauthStatus === "connected") {
      feedback.innerHTML = `<div class="notice success-notice"><strong>Nova conta conectada</strong><p>A conta foi adicionada ao CompeTIDOR por OAuth oficial.</p></div>`;
    } else if (oauthStatus === "error") {
      feedback.innerHTML = `<div class="notice danger-notice"><strong>OAuth não concluiu</strong><p>O Mercado Livre não retornou uma autorização válida para esta tentativa.</p></div>`;
    } else {
      feedback.innerHTML = "";
    }
  }
  list.innerHTML = diagnostics + state.data.accounts
    .map(
      (account) => `
        <article class="account-item">
          <span class="account-color" style="background:${account.color}"></span>
          <div class="account-main">
            <strong>${account.nickname}</strong>
            <div class="meta-row">
              <span>Seller ${account.seller_id}</span>
              <span>${account.site_id}</span>
              <span>${formatDateBR(account.last_sync)}</span>
              ${account.permalink ? `<a href="${account.permalink}" target="_blank" rel="noreferrer">Perfil ML</a>` : ""}
            </div>
            ${account.error ? `<p class="error-text">${account.error}</p>` : ""}
          </div>
          <div class="account-actions">
            <span class="badge ${account.official ? "winning" : account.status === "oauth_error" ? "losing" : "sharing"}">
              ${account.official ? "Oficial OAuth" : account.status === "oauth_error" ? "Erro OAuth" : "Demo"}
            </span>
            ${account.official ? `<a class="mini-button button-link" href="/api/oauth/start?switch_account=1">Reautenticar</a>` : ""}
            ${account.official ? `<button class="mini-button" data-sync-account="${account.id}" ${account.sync_progress?.status === "running" ? "disabled" : ""}>${account.sync_progress?.status === "running" ? "Sincronizando..." : "Sincronizar anúncios"}</button>` : ""}
            ${account.official ? `<button class="mini-button danger-button" data-unlink-account="${account.id}" data-account-name="${account.nickname}">Desvincular</button>` : ""}
            ${syncProgressHtml(account)}
            ${account.last_catalog_refresh_at ? `<small class="account-catalog-line" title="${escapeAttr(account.catalog_refresh_status || "Última varredura de catálogo")}">${escapeText(`Catálogo: ${formatDateBR(account.last_catalog_refresh_at)} · ${account.catalog_refresh_status || "varredura concluída"}`)}</small>` : ""}
            ${account.webhook_status ? `<small class="account-webhook-line" title="${escapeAttr(`${account.webhook_status} · ${formatDateBR(account.last_webhook_at)}`)}">${escapeText(`Última notificação: ${account.webhook_status.replace(/^Última notificação processada:\s*/i, "")} · ${formatDateBR(account.last_webhook_at)}`)}</small>` : ""}
          </div>
        </article>
      `
    )
    .join("");
}

function syncProgressHtml(account) {
  const progress = account.sync_progress;
  if (!progress) return account.sync_status ? `<small>${escapeText(account.sync_status)}</small>` : "";
  const percent = Math.max(0, Math.min(100, Number(progress.percent || 0)));
  const count = progress.total
    ? `${Number(progress.completed || 0).toLocaleString("pt-BR")} de ${Number(progress.total).toLocaleString("pt-BR")} anúncios`
    : "Preparando a contagem de anúncios";
  const eta = progress.status === "running" && Number.isFinite(Number(progress.eta_seconds)) && Number(progress.eta_seconds) > 0
    ? ` · estimativa: ${formatDuration(Number(progress.eta_seconds))}`
    : "";
  const tone = progress.status === "error" || progress.status === "interrupted" ? "error" : progress.status === "completed" ? "completed" : "running";
  return `<div class="sync-progress ${tone}">
    <div><span>${escapeText(progress.message || account.sync_status || "Sincronizando anúncios")}</span><strong>${progress.total ? `${percent.toFixed(percent % 1 ? 1 : 0)}%` : ""}</strong></div>
    <div class="sync-progress-track"><span style="width:${progress.total ? percent : 8}%"></span></div>
    <small>${escapeText(count + eta)}</small>
  </div>`;
}

function formatDuration(seconds) {
  const total = Math.max(0, Math.round(seconds || 0));
  if (total < 60) return `menos de 1 min`;
  const minutes = Math.round(total / 60);
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return remainder ? `${hours}h ${remainder}min` : `${hours}h`;
}

function reputationPeriodLabel(period) {
  return String(period || '').replace(/^(\d+) days?$/, '$1 dias') || 'Período não informado';
}

function reputationAccountInfo(account) {
  const rows = typeof state !== 'undefined' ? (state.data?.operations?.revenue || []) : [];
  const row = rows.find((item) => item.account === account) || {};
  const level = String(row.reputation_level || '').toLowerCase();
  const step = Number(level.match(/^(\d)_/)?.[1] || 0);
  const names = {5: 'Verde', 4: 'Verde claro', 3: 'Amarelo', 2: 'Laranja', 1: 'Vermelho'};
  const thermo = step ? `<div class="rep-thermo" data-level="${step}" role="img" aria-label="Termômetro de reputação: ${names[step]}">${[1, 2, 3, 4, 5].map((n) => `<i class="${n === step ? 'on' : ''}"></i>`).join('')}</div>` : '';
  const badge = typeof dashboardReputation === 'function' && (row.power_seller_status || row.reputation_level) ? dashboardReputation(row) : '';
  return {thermo, badge, levelName: names[step] || ''};
}

function renderReputationMetrics(metrics) {
  return metrics.map(metric => {
    const rows = [
      ['claims', 'Reclamações'],
      ['cancellations', 'Vendas canceladas pelo vendedor'],
      ['delayed_handling_time', 'Envios atrasados'],
    ];
    const cards = rows.map(([key, label]) => {
      const detail = metric.metric_details?.[key] || {};
      const useReal = typeof detail.real_rate === 'number' && Number.isFinite(detail.real_rate);
      const displayedRate = useReal ? detail.real_rate : detail.rate;
      const displayedCount = useReal ? detail.real_value : detail.value;
      const hasRate = typeof displayedRate === 'number' && Number.isFinite(displayedRate);
      const rate = hasRate ? `${displayedRate.toLocaleString('pt-BR', {maximumFractionDigits: 2})}%` : 'Não informado';
      const quantity = Number.isInteger(displayedCount) ? `${displayedCount.toLocaleString('pt-BR')} venda(s) afetada(s)` : 'Quantidade não informada';
      return `<div class="reputation-metric rep-${key.replaceAll('_', '-')} ${hasRate ? '' : 'unavailable'}">
        <span><i class="rep-icon" aria-hidden="true"></i>${escapeText(label)}</span><strong>${rate}</strong>
        <small>${hasRate ? escapeText(quantity) : 'Percentual não retornado pela API para esta conta.'}</small>
        ${hasRate ? `<small>${escapeText(reputationPeriodLabel(detail.period))}</small>` : ''}

        ${detail.stale ? `<small class="error-text">Último dado disponível · ${escapeText(detail.updated_at || '')}</small>` : ''}
      </div>`;
    }).join('');
    const info = reputationAccountInfo(metric.account);
    return `<article class="metric-item reputation-account">
      <div class="metric-header"><span class="rep-avatar" aria-hidden="true">${escapeText(String(metric.account || '?').trim().charAt(0))}</span><div class="rep-id"><strong>${escapeText(metric.account || '')}</strong><span>Consulta: ${escapeText(metric.updated_at || 'Aguardando sincronização')}</span></div>${info.badge}</div>
      ${info.thermo ? `<div class="rep-level">${info.thermo}<small>Reputação ${escapeText(info.levelName.toLowerCase())}</small></div>` : ''}
      <div class="reputation-metrics-grid">${cards}</div>
      <p class="reputation-source-note">Taxas reais de ocorrências · quando há proteção, mostramos os valores anteriores à aplicação do benefício.</p>
    </article>`;
  }).join('') || '<div class="notice">Aguardando a consulta de reputação das contas conectadas.</div>';
}

function renderCompetitors() {
  const list = document.querySelector("#competitors-list");
  const competitors = state.data.competitors || [];
  const pageInfo = paginate(competitors, state.competitorsPage);
  state.competitorsPage = pageInfo.current;
  list.innerHTML = competitors.length ? paginationHtml("competitorsPage", pageInfo) + pageInfo.items
    .map(
      (competitor) => `
        <article class="competitor-item">
          <div class="competitor-main">
            <div class="competitor-title-row">
              <div>
                <strong>${competitor.name}</strong>
                <small>Seller ${competitor.seller_id || "-"}</small>
              </div>
              <div class="competitor-actions">
                ${competitor.permalink ? `<a class="mini-button button-link" href="${competitor.permalink}" target="_blank" rel="noreferrer">Abrir perfil</a>` : ""}
                <button class="mini-button" type="button" data-refresh-competitor="${competitor.seller_id}" data-competitor-limit="${competitor.analysis_limit || 100}">Atualizar</button>
                <button class="mini-button danger-button" type="button" data-delete-competitor="${competitor.seller_id}" data-competitor-name="${escapeAttr(competitor.name)}">Remover</button>
              </div>
            </div>
            <div class="meta-row">
              <span>${competitor.items_total ?? competitor.watched_products ?? 0} anúncios</span>
              ${competitor.analysis_limit ? `<span>${competitor.items_loaded || 0}/${competitor.analysis_limit} analisados</span>` : ""}
              ${competitor.source ? `<span>${competitor.source === "sites_search_public" ? "Busca pública" : "OAuth"}</span>` : ""}
              ${competitor.reputation ? `<span>Reputação ${competitor.reputation}</span>` : ""}
              ${competitor.updated_at ? `<span>${formatDateBR(competitor.updated_at)}</span>` : ""}
            </div>
            ${competitor.sync_error ? `<div class="notice danger-notice competitor-error">${escapeText(competitor.sync_error)}</div>` : ""}
            ${competitor.items ? `
              <div class="item-facts competitor-facts">
                ${fact("Menor preço", competitor.price_min ? money.format(competitor.price_min) : "-")}
                ${fact("Maior preço", competitor.price_max ? money.format(competitor.price_max) : "-")}
                ${fact("Preço médio", competitor.price_avg ? money.format(competitor.price_avg) : "-")}
                ${fact("Leitura pública", competitor.estimated_revenue ? money.format(competitor.estimated_revenue) : "-")}
              </div>
              <details class="competitor-products">
                <summary>Ver anúncios analisados</summary>
                <div class="competitor-product-list">
                  ${competitor.items.slice(0, 12).map((item) => `
                    <a href="${item.permalink || "#"}" target="_blank" rel="noreferrer">
                      ${item.thumbnail ? `<img src="${item.thumbnail}" alt="${escapeAttr(item.title)}" loading="lazy" />` : `<span class="competitor-thumb-empty"></span>`}
                      <span>${escapeText(item.title)}</span>
                      <strong>${money.format(item.price || 0)}</strong>
                      <small>${item.sold_quantity || 0} vendas públicas · ${listingTypeLabel(item.listing_type_id)}</small>
                    </a>
                  `).join("")}
                </div>
              </details>
              <p class="catalog-action subtle-action">${competitor.note || ""}</p>
            ` : ""}
          </div>
          <span class="badge sharing">${competitor.catalog_wins ? `${competitor.catalog_wins} vitórias catálogo` : `${competitor.items_loaded || 0} carregados`}</span>
        </article>
      `
    )
    .join("") + paginationHtml("competitorsPage", pageInfo) : `<div class="notice">Nenhum concorrente acompanhado ainda.</div>`;
}

function renderScan() {
  const list = document.querySelector("#scan-list");
  if (!list || !state.data) return;
  const scans = state.data.scan_items || [];
  const pageInfo = paginate(scans, state.scanPage);
  state.scanPage = pageInfo.current;
  list.innerHTML = scans.length ? paginationHtml("scanPage", pageInfo) + pageInfo.items.map((scan) => {
    const history = scan.history || [];
    const minimum = Number(scan.minimum_price || 0);
    const belowOffers = scan.below_minimum_offers || [];
    const belowMinimum = belowOffers.length || (minimum && Number(scan.last_price || 0) <= minimum);
    return `
      <article class="scan-item ${belowMinimum ? "danger" : ""}" data-scan-card="${scan.id}">
        <div class="scan-head">
          <a class="product-media scan-media" href="${scan.last_permalink || scan.url || "#"}" target="_blank" rel="noreferrer">
            ${scan.last_thumbnail ? `<img src="${scan.last_thumbnail}" alt="${escapeAttr(scan.name)}" loading="lazy" />` : `<span>${(scan.name || scan.item_id || "SC").slice(0, 2).toUpperCase()}</span>`}
          </a>
          <div class="scan-main">
            <strong>${escapeText(scan.name)}</strong>
            <div class="item-facts">
              ${fact("Anúncio ML", scan.item_id || "-")}
              ${fact("Vendedor atual", scan.last_seller_name || "-")}
              ${fact("Preço atual", scan.last_price ? money.format(scan.last_price) : "Sem scan")}
              ${fact("Tipo de scan", scan.target_type === "catalog_product" ? `Catálogo (${scan.offer_count || 0} ofertas ativas)` : "Anúncio")}
              ${fact("Último scan", formatDateBR(scan.last_scan_at || "-"))}
              ${fact("Automático", scan.auto_scan_error ? "Com erro" : "Ativo")}
              ${fact("Último auto", formatDateBR(scan.last_auto_scan_at || "-"))}
            </div>
            <form class="scan-min-form" data-scan-update="${scan.id}">
              <label>Preço mínimo para alerta <span class="money-field"><input name="minimum_price" type="number" min="0" step="0.01" value="${minimum || 0}" /></span></label>
              <button class="mini-button success-button" type="submit">Salvar mínimo</button>
            </form>
            ${scan.auto_scan_error ? `<p class="catalog-action subtle-action">Último erro automático: ${escapeText(scan.auto_scan_error)}</p>` : ""}
          </div>
          <div class="scan-actions">
            <button class="mini-button scan-run-button" type="button" data-run-scan="${scan.id}">Rodar scan</button>
            <button class="mini-button danger-button" type="button" data-delete-scan="${scan.id}" data-scan-name="${escapeAttr(scan.name)}">Excluir</button>
          </div>
        </div>
        <div class="scan-history">
          ${belowOffers.length ? `
            <div class="scan-under-list">
              <strong>Ofertas abaixo do mínimo</strong>
              ${belowOffers.map((offer) => `
                <a href="${offer.permalink || "#"}" target="_blank" rel="noreferrer" class="scan-under-row">
                  <span>${escapeText(offer.seller_name || "-")}</span>
                  <small>${offer.item_id || "-"}</small>
                  <strong>${money.format(offer.price || 0)}</strong>
                </a>
              `).join("")}
            </div>
          ` : ""}
          ${history.length ? history.slice(0, 8).map((entry) => `
            <div class="scan-history-row ${Number(entry.price || 0) <= minimum && minimum ? "under-minimum" : ""}">
              <span>${formatDateBR(entry.created_at)}</span>
              <strong>${money.format(entry.price || 0)}</strong>
              <span>${escapeText(entry.seller_name || "-")}</span>
              <small>${entry.changed ? "Preço alterado" : "Primeiro scan"}</small>
            </div>
          `).join("") : `<div class="notice">Nenhum scan rodado ainda para este produto.</div>`}
        </div>
      </article>
    `;
  }).join("") + paginationHtml("scanPage", pageInfo) : `<div class="notice">Nenhum produto em Scan ainda. Cadastre um produto padrão e cole o link do anúncio para começar.</div>`;
}

function returnsDateRange(filters = state.returnsFilters) {
  if (filters.period === "custom") {
    if (!filters.dateFrom || !filters.dateTo) {
      throw new Error("Informe as datas inicial e final do período personalizado.");
    }
    if (filters.dateFrom > filters.dateTo) {
      throw new Error("A data inicial não pode ser posterior à data final.");
    }
    return { date_from: filters.dateFrom, date_to: filters.dateTo, days: "" };
  }
  const days = Math.max(1, Number(filters.period || 90));
  const end = new Date();
  const start = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  start.setDate(start.getDate() - (days - 1));
  return { date_from: localDateValue(start), date_to: localDateValue(end), days };
}

function returnsQueryString() {
  const filters = state.returnsFilters;
  const range = returnsDateRange(filters);
  const query = new URLSearchParams({
    account: filters.account || "all",
    status: filters.status || "all",
    defect: filters.defect || "all",
    cost: filters.cost || "all",
    sku: filters.sku || "",
    q: filters.query || "",
    sort: filters.sort || "date_desc",
    page: String(state.returnsPage || 1),
    per_page: String(state.returnsPageSize || 20),
    date_from: range.date_from,
    date_to: range.date_to,
  });
  return query.toString();
}

async function loadReturns(force = false) {
  if (state.returnsLoading) return;
  if (state.returnsData && !force) {
    renderReturns();
    return;
  }
  state.returnsLoading = true;
  state.returnsError = "";
  renderReturns();
  try {
    state.returnsData = await api(`/api/returns?${returnsQueryString()}`);
  } catch (error) {
    state.returnsError = error.message || "Não foi possível consultar as devoluções sincronizadas.";
  } finally {
    state.returnsLoading = false;
    renderReturns();
  }
}

function setReturnsSelectOptions(select, options, allLabel, selected) {
  if (!select) return;
  const rows = Array.isArray(options) ? options : [];
  select.innerHTML = `<option value="all">${allLabel}</option>${rows
    .map((row) => `<option value="${escapeAttr(row.id)}">${escapeText(row.name || row.label || row.id)}</option>`)
    .join("")}`;
  select.value = [...select.options].some((option) => option.value === selected) ? selected : "all";
}

function hydrateReturnsFilters(data = state.returnsData) {
  const form = document.querySelector("#returns-filters");
  if (!form) return;
  const filters = state.returnsFilters;
  const connected = connectedAccounts().map((account) => ({
    id: String(account.id || account.seller_id),
    name: account.nickname || `Seller ${account.seller_id}`,
  }));
  const storedAccounts = data?.options?.accounts || [];
  const accountMap = new Map([...connected, ...storedAccounts].map((row) => [String(row.id), row]));
  setReturnsSelectOptions(form.elements.account, [...accountMap.values()], "Todas as contas", filters.account);
  setReturnsSelectOptions(form.elements.status, data?.options?.statuses, "Todos os status", filters.status);
  setReturnsSelectOptions(form.elements.defect, data?.options?.defects, "Todos os motivos", filters.defect);
  form.elements.period.value = filters.period;
  form.elements.date_from.value = filters.dateFrom;
  form.elements.date_to.value = filters.dateTo;
  form.elements.cost.value = filters.cost;
  form.elements.sku.value = filters.sku;
  form.elements.q.value = filters.query;
  form.elements.sort.value = filters.sort;
  form.elements.per_page.value = String(state.returnsPageSize);
  form.querySelectorAll(".returns-custom-date").forEach((node) => {
    node.hidden = filters.period !== "custom";
  });
}

function returnSummaryCard(label, value, description, tone = "neutral") {
  return `
    <article class="return-summary-card ${tone}">
      <small>${escapeText(label)}</small>
      <strong>${escapeText(value)}</strong>
      <span>${escapeText(description)}</span>
    </article>
  `;
}

function renderReturnsSummary(summary = {}) {
  const target = document.querySelector("#returns-summary");
  if (!target) return;
  target.innerHTML = [
    returnSummaryCard("Devoluções", Number(summary.returns || 0).toLocaleString("pt-BR"), "Ocorrências no período"),
    returnSummaryCard("Unidades devolvidas", Number(summary.units || 0).toLocaleString("pt-BR"), "Quantidade total de produtos"),
    returnSummaryCard("Custo confirmado", money.format(summary.cost || 0), "Cobranças oficiais de retorno", Number(summary.cost || 0) > 0 ? "danger" : "positive"),
    returnSummaryCard("Custo médio", money.format(summary.average_cost || 0), "Por devolução encontrada"),
    returnSummaryCard("Exigem ação", Number(summary.action_required || 0).toLocaleString("pt-BR"), "Pendências para tratar", Number(summary.action_required || 0) ? "warning" : "positive"),
    returnSummaryCard("Defeitos", Number(summary.defects || 0).toLocaleString("pt-BR"), "Motivo associado a defeito", Number(summary.defects || 0) ? "danger" : "positive"),
    returnSummaryCard("Em trânsito", Number(summary.in_transit || 0).toLocaleString("pt-BR"), "Retornos ainda a caminho"),
    returnSummaryCard("Recebidas / concluídas", `${Number(summary.received || 0).toLocaleString("pt-BR")} / ${Number(summary.closed || 0).toLocaleString("pt-BR")}`, "Triagem e encerramento"),
  ].join("");
}

function returnBreakdownRows(rows, valueLabel = "devoluções") {
  const list = Array.isArray(rows) ? rows : [];
  if (!list.length) return `<div class="returns-analysis-empty">Sem dados suficientes neste período.</div>`;
  const max = Math.max(...list.map((row) => Number(row.returns || 0)), 1);
  return `<div class="returns-breakdown-list">${list.map((row) => `
    <div class="returns-breakdown-row">
      <div><strong>${escapeText(row.label || row.name || row.id || "Não informado")}</strong><span>${Number(row.returns || 0).toLocaleString("pt-BR")} ${valueLabel} · ${Number(row.units || 0).toLocaleString("pt-BR")} un.</span></div>
      <strong>${money.format(row.cost || 0)}</strong>
      <span class="returns-bar"><i style="width:${Math.max(4, Number(row.returns || 0) / max * 100)}%"></i></span>
    </div>
  `).join("")}</div>`;
}

function renderReturnsAnalysis(analysis = {}) {
  const target = document.querySelector("#returns-analysis");
  if (!target) return;
  const topSkus = Array.isArray(analysis.top_skus) ? analysis.top_skus : [];
  const trend = Array.isArray(analysis.trend) ? analysis.trend : [];
  const trendMax = Math.max(...trend.map((row) => Number(row.returns || 0)), 1);
  target.innerHTML = `
    <section class="returns-analysis-block returns-top-products">
      <header><span>Produtos mais devolvidos</span><small>Quantidade, custo e valor vendido</small></header>
      <div class="returns-product-ranking">
        ${topSkus.length ? topSkus.map((row, index) => `
          <article>
            <span class="returns-rank">${index + 1}</span>
            ${row.thumbnail ? `<img class="sale-thumb return-rank-thumb" src="${escapeAttr(row.thumbnail)}" alt="" loading="lazy" />` : `<span class="sale-thumb sale-thumb-empty return-rank-thumb"></span>`}
            <div><strong>${escapeText(row.sku || "Sem SKU")}</strong><span>${escapeText(row.title || "Produto devolvido")}</span></div>
            <div class="returns-rank-numbers"><strong>${Number(row.units || 0).toLocaleString("pt-BR")} un.</strong><span>${Number(row.returns || 0).toLocaleString("pt-BR")} devoluções</span><small>${money.format(row.cost || 0)} de custo</small></div>
          </article>
        `).join("") : `<div class="returns-analysis-empty">A sincronização ainda não encontrou produtos devolvidos.</div>`}
      </div>
    </section>
    <section class="returns-analysis-block">
      <header><span>Causas classificadas</span><small>Defeitos e demais motivos</small></header>
      ${returnBreakdownRows(analysis.defects)}
    </section>
    <section class="returns-analysis-block">
      <header><span>Etapa operacional</span><small>Onde cada devolução está</small></header>
      ${returnBreakdownRows(analysis.statuses)}
    </section>
    <section class="returns-analysis-block">
      <header><span>Impacto por conta</span><small>Distribuição entre lojas</small></header>
      ${returnBreakdownRows(analysis.accounts)}
    </section>
    <section class="returns-analysis-block returns-trend-block">
      <header><span>Evolução mensal</span><small>Volume de devoluções sincronizadas</small></header>
      <div class="returns-trend">
        ${trend.length ? trend.map((row) => `
          <div title="${Number(row.returns || 0)} devoluções em ${escapeAttr(row.period)}">
            <strong>${Number(row.returns || 0)}</strong>
            <span><i style="height:${Math.max(8, Number(row.returns || 0) / trendMax * 100)}%"></i></span>
            <small>${escapeText(String(row.period || "").replace(/^(\d{4})-(\d{2})$/, "$2/$1"))}</small>
          </div>
        `).join("") : `<div class="returns-analysis-empty">Sem histórico mensal no período.</div>`}
      </div>
    </section>
  `;
}

function returnStatusTone(record) {
  if (record.action_required) return "action";
  const status = String(record.workflow_status || "");
  if (status === "concluida") return "completed";
  if (status === "recebida") return "received";
  if (status === "transito") return "transit";
  return "open";
}

function returnItemHtml(item) {
  return `
    <article class="return-product-row">
      ${item.thumbnail ? `<img class="sale-thumb return-thumb" src="${escapeAttr(item.thumbnail)}" alt="${escapeAttr(item.title || "Produto devolvido")}" loading="lazy" />` : `<span class="sale-thumb sale-thumb-empty return-thumb"></span>`}
      <div class="return-product-copy">
        <strong>${escapeText(item.title || "Produto devolvido")}</strong>
        <div class="return-copy-row">
          ${copyChip("SKU", item.sku || "-")}
          ${copyChip("Anúncio", item.item_id || "-")}
          <span class="return-info-chip"><small>Quantidade</small><strong>${Number(item.quantity || 0).toLocaleString("pt-BR")}</strong></span>
          <span class="return-info-chip"><small>Valor da venda</small><strong>${money.format(item.sale_amount || 0)}</strong></span>
        </div>
      </div>
    </article>
  `;
}

const RETURN_REASON_LABELS = {
  PDD9949: "Fomos informados que o produto chegou avariado",
};

function returnReasonLabel(record = {}) {
  const reasonId = String(record.reason_id || "").trim().toUpperCase();
  const raw = String(record.reason_detail || record.reason || record.problem || "").trim();
  const embeddedCode = raw.match(/\b([A-Z]{2,12}\d{2,})\b/i)?.[1]?.toUpperCase() || "";
  const mapped = RETURN_REASON_LABELS[reasonId] || RETURN_REASON_LABELS[embeddedCode];
  if (mapped) return mapped;
  const normalizedRaw = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s-]+/g, "_");
  const workflowOnly = [
    "warehouse_decision", "preferred_to_keep_product", "prefered_to_keep_product",
    "devolucao_finalizada", "reembolso_para_o_comprador", "mediacao_com_devolucao",
    "devolucao_habilitada", "devolucao_a_caminho", "sem_custo_de_envio",
  ].some((value) => normalizedRaw.includes(value));
  const structuralOnly = raw
    .split("·")
    .map((value) => value.trim())
    .filter(Boolean)
    .every((value) => /^(?:[A-Z]{2,12}\d{2,}|mediation|mediations|return|returns|claim|claims)$/i.test(value));
  if (raw && !structuralOnly && !workflowOnly) return raw;
  if (record.defect_label && record.defect_label !== "Outros motivos") return record.defect_label;
  return "Motivo original ainda não detalhado pela API oficial";
}

function returnDetail(label, value, emphasis = false) {
  return `<div class="return-detail ${emphasis ? "emphasis" : ""}"><small>${escapeText(label)}</small><strong>${escapeText(value || "-")}</strong></div>`;
}

function renderReturnRecord(record) {
  const items = Array.isArray(record.items) ? record.items : [];
  const shipment = record.shipment || {};
  const review = record.review || {};
  const errors = Array.isArray(record.sync_errors) ? record.sync_errors.filter(Boolean) : [];
  const tone = returnStatusTone(record);
  const statusLabelText = record.workflow_label || "Em acompanhamento";
  return `
    <article class="return-record ${tone}">
      <header class="return-record-head">
        <div>
          <span class="return-state-dot"></span>
          <div><small>${escapeText(record.account || "Conta Mercado Livre")}</small><h3>${escapeText(items[0]?.title || `Devolução ${record.return_id || record.claim_id || ""}`)}</h3></div>
        </div>
        <div class="return-record-status">
          ${record.action_required ? `<span class="return-action-badge">Ação necessária</span>` : ""}
          <span class="return-status-badge">${escapeText(statusLabelText)}</span>
          <small>${formatDateBR(record.created_at || record.last_updated || "-")}</small>
        </div>
      </header>
      <div class="return-id-strip">
        ${copyChip("Pedido", record.order_id || "-")}
        ${copyChip("Reclamação", record.claim_id || "-")}
        ${copyChip("Devolução", record.return_id || "-")}
        ${shipment.id ? copyChip("Envio", shipment.id) : ""}
        ${shipment.tracking_number ? copyChip("Rastreio", shipment.tracking_number) : ""}
      </div>
      <div class="return-products">${items.length ? items.map(returnItemHtml).join("") : `<div class="notice">A API não retornou os itens associados a esta devolução.</div>`}</div>
      <div class="return-operational-grid">
        <section>
          <header>Motivo e responsabilidade</header>
          ${returnDetail("Motivo informado", returnReasonLabel(record))}
          ${returnDetail("Classificação", record.defect_label || "Outros motivos")}
          ${returnDetail("Responsável pela ação", record.action_responsible || "Não informado")}
          ${returnDetail("Atendimento", record.fulfilled === true ? "Atendido" : record.fulfilled === false ? "Pendente" : "Não informado")}
        </section>
        <section>
          <header>Logística reversa</header>
          ${returnDetail("Status do envio", shipment.status || record.return_status || "Não informado")}
          ${returnDetail("Substatus", shipment.substatus || "-")}
          ${returnDetail("Modalidade", shipment.tracking_method || record.return_type || "Não informada")}
          ${returnDetail("Última atualização", formatDateBR(shipment.last_updated || record.last_updated || "-"))}
        </section>
        <section>
          <header>Revisão do produto</header>
          ${returnDetail("Etapa", review.stage || "Ainda sem revisão")}
          ${returnDetail("Condição recebida", review.product_condition || "Não informada")}
          ${returnDetail("Destino", review.product_destination || "Não informado")}
          ${returnDetail("Resultado para o vendedor", review.seller_status || review.seller_reason || "Não informado")}
        </section>
        <section class="return-financial-section">
          <header>Impacto financeiro</header>
          ${returnDetail("Custo da devolução", record.cost_status === "confirmed" || Number(record.cost || 0) > 0 ? money.format(record.cost || 0) : "Sem cobrança confirmada", Number(record.cost || 0) > 0)}
          ${returnDetail("Valor relacionado", money.format(record.sale_amount || 0))}
          ${returnDetail("Escopo da cobrança", record.cost_scope || "Não informado")}
          ${returnDetail("Unidades", Number(record.total_quantity || 0).toLocaleString("pt-BR"))}
        </section>
      </div>
      ${record.action_required ? `<div class="return-action-callout"><strong>Prioridade operacional</strong><span>Esta devolução possui uma ação pendente na API oficial. Confira a reclamação no painel do Mercado Livre.</span></div>` : ""}
      ${errors.length ? `<details class="return-sync-warning"><summary>Dados oficiais parcialmente indisponíveis (${errors.length})</summary><p>${errors.map(escapeText).join(" · ")}</p></details>` : ""}
    </article>
  `;
}

function renderReturnsSync() {
  const progress = state.returnsSyncProgress;
  const box = document.querySelector("#returns-sync-progress");
  const button = document.querySelector("#returns-sync");
  const freshness = document.querySelector("#returns-last-sync");
  const sync = state.returnsData?.sync || {};
  if (freshness) {
    freshness.textContent = sync.last_sync_at ? `Última sincronização: ${formatDateBR(sync.last_sync_at)}` : "Ainda não sincronizado";
  }
  if (button) button.disabled = progress?.status === "running";
  if (!box) return;
  box.hidden = !progress;
  if (!progress) return;
  const percent = Math.max(0, Math.min(100, Number(progress.percent || 0)));
  box.classList.toggle("error", progress.status === "error");
  box.classList.toggle("completed", progress.status === "completed");
  box.querySelector("strong").textContent = progress.status === "completed" ? "Sincronização concluída" : progress.status === "error" ? "Sincronização interrompida" : "Consultando devoluções oficiais";
  box.querySelector("span").style.width = `${percent}%`;
  box.querySelector("small").textContent = progress.message || "Processando dados oficiais do Mercado Livre";
}

function renderReturns() {
  hydrateReturnsFilters();
  renderReturnsSync();
  const summary = document.querySelector("#returns-summary");
  const analysis = document.querySelector("#returns-analysis");
  const list = document.querySelector("#returns-list");
  const empty = document.querySelector("#returns-empty");
  const pagination = document.querySelector("#returns-pagination");
  const title = document.querySelector("#returns-result-title");
  const generated = document.querySelector("#returns-generated-at");
  if (!summary || !analysis || !list || !empty || !pagination) return;

  if (!state.returnsData && !state.returnsLoading && !state.returnsError) {
    loadReturns();
  }
  if (state.returnsLoading && !state.returnsData) {
    summary.innerHTML = Array.from({ length: 8 }, () => `<article class="return-summary-card loading"><span></span><strong></strong><small></small></article>`).join("");
    analysis.innerHTML = `<div class="returns-loading-state"><span></span><strong>Organizando devoluções sincronizadas...</strong></div>`;
    list.innerHTML = "";
    empty.hidden = true;
    pagination.innerHTML = "";
    return;
  }
  if (state.returnsError && !state.returnsData) {
    summary.innerHTML = "";
    analysis.innerHTML = `<div class="notice danger-notice">${escapeText(state.returnsError)}</div>`;
    list.innerHTML = "";
    empty.hidden = true;
    pagination.innerHTML = "";
    return;
  }

  const data = state.returnsData || {};
  hydrateReturnsFilters(data);
  renderReturnsSummary(data.summary || {});
  renderReturnsAnalysis(data.analysis || {});
  const records = Array.isArray(data.records) ? data.records : [];
  list.innerHTML = records.map(renderReturnRecord).join("");
  empty.hidden = records.length > 0;
  if (title) title.textContent = `${Number(data.total || 0).toLocaleString("pt-BR")} devolução(ões) no período`;
  if (generated) generated.textContent = data.generated_at ? `Atualizado em ${formatDateBR(data.generated_at)}` : "";
  pagination.innerHTML = paginationHtml("returnsPage", {
    total: Number(data.total || 0),
    current: Number(data.page || 1),
    pages: Number(data.pages || 1),
    pageSize: Number(data.per_page || state.returnsPageSize),
  });
}

async function syncReturns() {
  if (state.returnsSyncProgress?.status === "running") return;
  let range;
  try {
    range = returnsDateRange();
  } catch (error) {
    showToast(error.message, "error");
    return;
  }
  const accountIds = state.returnsFilters.account === "all" ? [] : [state.returnsFilters.account];
  state.returnsSyncProgress = { status: "running", percent: 2, message: "Adicionando a sincronização à fila oficial..." };
  renderReturnsSync();
  try {
    const queued = await api("/api/returns/sync", {
      method: "POST",
      body: JSON.stringify({
        account_ids: accountIds,
        date_from: range.date_from,
        date_to: range.date_to,
        days: range.days || 90,
      }),
    });
    const result = await waitForAsyncOperation(queued, (message, job = {}) => {
      const detail = job.detail || {};
      let percent = Number(job.percent || 0);
      if (!percent && detail.claims_total) {
        percent = Math.min(96, Number(detail.claims_completed || 0) / Math.max(1, Number(detail.claims_total)) * 100);
      }
      state.returnsSyncProgress = { status: "running", percent: Math.max(3, percent), message: message || "Consultando devoluções..." };
      renderReturnsSync();
    }, 30 * 60 * 1000);
    state.returnsSyncProgress = {
      status: "completed",
      percent: 100,
      message: `${Number(result.returns_found || 0).toLocaleString("pt-BR")} devolução(ões) encontrada(s) em ${Number(result.accounts || 0).toLocaleString("pt-BR")} conta(s).`,
    };
    state.returnsPage = 1;
    await loadReturns(true);
    showToast("Central de Devoluções atualizada com os dados oficiais disponíveis.");
  } catch (error) {
    state.returnsSyncProgress = { status: "error", percent: 100, message: error.message || "Não foi possível concluir a sincronização." };
    showToast(state.returnsSyncProgress.message, "error");
  } finally {
    renderReturnsSync();
  }
}

function localDateValue(value) {
  const date = value instanceof Date ? value : new Date(value);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function statisticsDateRange(form) {
  const period = form.elements.period.value;
  const today = new Date();
  let start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  let end = new Date(start);
  if (period === "yesterday") {
    start.setDate(start.getDate() - 1);
    end = new Date(start);
  } else if (period === "week") {
    start.setDate(start.getDate() - 6);
  } else if (period === "fortnight") {
    start.setDate(start.getDate() - 14);
  } else if (period === "quarter") {
    start.setDate(start.getDate() - 89);
  } else if (period === "month") {
    start = new Date(today.getFullYear(), today.getMonth(), 1);
  } else if (period === "year") {
    start = new Date(today.getFullYear(), 0, 1);
  } else if (period === "specific_date") {
    const selected = form.elements.specific_date.value || localDateValue(today);
    return { date_from: selected, date_to: selected };
  } else if (period === "specific_month") {
    const selected = form.elements.specific_month.value || `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
    const [year, month] = selected.split("-").map(Number);
    start = new Date(year, month - 1, 1);
    end = new Date(year, month, 0);
  } else if (period === "custom") {
    const dateFrom = form.elements.date_from.value;
    const dateTo = form.elements.date_to.value;
    if (!dateFrom || !dateTo) throw new Error("Informe as datas inicial e final do período personalizado.");
    return { date_from: dateFrom, date_to: dateTo };
  }
  return { date_from: localDateValue(start), date_to: localDateValue(end) };
}

function updateStatisticsPeriodFields() {
  const form = document.querySelector("#statistics-form");
  if (!form) return;
  const period = form.elements.period.value;
  form.querySelectorAll("[data-statistics-date]").forEach((node) => { node.hidden = period !== "specific_date"; });
  form.querySelectorAll("[data-statistics-month]").forEach((node) => { node.hidden = period !== "specific_month"; });
  form.querySelectorAll("[data-statistics-custom]").forEach((node) => { node.hidden = period !== "custom"; });
}

function updateStatisticsReportFields() {
  const form = document.querySelector("#statistics-form");
  if (!form) return;
  const noSales = form.elements.report_type?.value === "no_sales";
  const skuHistory = form.elements.report_type?.value === "sku_history";
  const title = document.querySelector("#statistics-title");
  if (title) title.textContent = noSales ? "SKUs ativos sem venda" : skuHistory ? "Histórico detalhado do SKU" : "Desempenho por SKU";
  const flexField = form.querySelector("[data-statistics-flex]");
  if (flexField) flexField.hidden = noSales;
  const brandField = form.querySelector("[data-statistics-brand]");
  if (brandField) brandField.hidden = !noSales;
  const availabilityField = form.querySelector("[data-statistics-availability]");
  if (availabilityField) availabilityField.hidden = !noSales;
  if (form.elements.min_available_days) form.elements.min_available_days.disabled = !noSales;
  if (form.elements.brand) {
    form.elements.brand.disabled = !noSales;
    if (!noSales) form.elements.brand.value = "";
  }
  if (form.elements.flex) {
    form.elements.flex.disabled = noSales;
    if (noSales) form.elements.flex.value = "all";
  }
  const submit = form.querySelector(".statistics-submit");
  if (submit) submit.textContent = noSales ? "Consultar SKUs" : skuHistory ? "Consultar histórico" : "Consultar vendas";
  if (form.elements.sku) {
    form.elements.sku.placeholder = skuHistory ? "Digite um SKU específico" : "Todos os SKUs";
    form.elements.sku.required = skuHistory;
  }
}

function renderStatistics() {
  const form = document.querySelector("#statistics-form");
  const feedback = document.querySelector("#statistics-feedback");
  const summary = document.querySelector("#statistics-summary");
  const results = document.querySelector("#statistics-results");
  if (!form || !feedback || !summary || !results) return;
  const accounts = connectedAccounts();
  const currentAccount = form.elements.account.value || "all";
  form.elements.account.innerHTML = `<option value="all">Todas as contas</option>${accounts
    .map((account) => `<option value="${escapeAttr(account.id || account.seller_id)}">${escapeText(account.nickname)}</option>`)
    .join("")}`;
  if ([...form.elements.account.options].some((option) => option.value === currentAccount)) {
    form.elements.account.value = currentAccount;
  }
  const brandOptions = document.querySelector("#statistics-brand-options");
  if (brandOptions) {
    const brands = [...new Set((state.data?.catalog || [])
      .map((item) => String(item.brand || "").trim())
      .filter(Boolean))]
      .sort((a, b) => a.localeCompare(b, "pt-BR"));
    brandOptions.innerHTML = brands.map((brand) => `<option value="${escapeAttr(brand)}"></option>`).join("");
  }
  const today = new Date();
  if (!form.elements.specific_date.value) form.elements.specific_date.value = localDateValue(today);
  if (!form.elements.specific_month.value) form.elements.specific_month.value = localDateValue(today).slice(0, 7);
  if (!form.elements.date_from.value) form.elements.date_from.value = localDateValue(new Date(today.getFullYear(), today.getMonth(), 1));
  if (!form.elements.date_to.value) form.elements.date_to.value = localDateValue(today);
  updateStatisticsPeriodFields();
  updateStatisticsReportFields();

  if (!accounts.length) {
    feedback.innerHTML = `<div class="notice">Conecte uma conta oficial do Mercado Livre para consultar as vendas.</div>`;
    summary.innerHTML = "";
    results.innerHTML = "";
    return;
  }
  if (state.statisticsLoading) {
    feedback.innerHTML = `<div class="statistics-loading"><span></span><strong>${escapeText(state.statisticsProgress || "Consultando pedidos oficiais...")}</strong></div>`;
  } else if (state.statisticsError) {
    feedback.innerHTML = `<div class="notice danger-notice">${escapeText(state.statisticsError)}</div>`;
  } else {
    feedback.innerHTML = "";
  }
  if (!state.statistics) {
    summary.innerHTML = "";
    results.innerHTML = state.statisticsAttempted
      ? ""
      : `<div class="notice">Selecione o relatório e os filtros desejados e clique em <strong>Consultar</strong>.</div>`;
    const updated = document.querySelector("#statistics-updated");
    if (updated) updated.textContent = "";
    return;
  }

  const data = state.statistics;
  const isNoSales = data.kind === "no_sales";
  const isSkuHistory = data.kind === "sku_history";
  const updated = document.querySelector("#statistics-updated");
  if (updated) updated.textContent = `${formatDateBR(data.date_from)} a ${formatDateBR(data.date_to)}`;
  const summaryData = data.summary || {};
  if (isSkuHistory) {
    summary.innerHTML = `
      <article><small>SKU consultado</small><strong>${escapeText(data.sku || "-")}</strong></article>
      <article><small>Unidades vendidas</small><strong>${Number(summaryData.units || 0).toLocaleString("pt-BR")}</strong></article>
      <article><small>Vendas</small><strong>${Number(summaryData.sales || 0).toLocaleString("pt-BR")}</strong></article>
      <article class="flex-stat"><small>Unidades Flex</small><strong>${Number(summaryData.flex_units || 0).toLocaleString("pt-BR")}</strong></article>
      <article><small>Faturamento</small><strong>${money.format(summaryData.revenue || 0)}</strong></article>
      <article class="${summaryData.profit_amount === null || summaryData.profit_amount === undefined ? "" : Number(summaryData.profit_amount) >= 0 ? "profit-positive" : "profit-negative"}">
        <small>Lucro / prejuízo consolidado</small>
        <strong>${summaryData.profit_amount === null || summaryData.profit_amount === undefined ? "Sem custo cadastrado" : money.format(summaryData.profit_amount)}</strong>
      </article>
      <article><small>Vendas com custo apurado</small><strong>${Number(summaryData.costed_sales || 0).toLocaleString("pt-BR")} de ${Number(summaryData.sales || 0).toLocaleString("pt-BR")}</strong></article>
      <article><small>Preço médio</small><strong>${money.format(summaryData.average_unit_price || 0)}</strong></article>
      <article><small>Menor preço</small><strong>${money.format(summaryData.minimum_unit_price || 0)}</strong></article>
      <article><small>Maior preço</small><strong>${money.format(summaryData.maximum_unit_price || 0)}</strong></article>
    `;
    const messages = (data.warnings || []).map((message) => `<div class="notice warning-notice">${escapeText(message)}</div>`).join("");
    const pageInfo = paginate(data.rows || [], state.statisticsPage, state.statisticsPageSize);
    state.statisticsPage = pageInfo.current;
    results.innerHTML = `${messages}
      <section class="sku-history-block">
        <h3>Vendas por dia</h3>
        ${(data.daily || []).length ? `<div class="sku-history-grid">
          ${(data.daily || []).map((row) => `<article>
            <strong>${formatDateBR(row.date)}</strong>
            <span>${Number(row.units || 0).toLocaleString("pt-BR")} unidade(s)</span>
            <span>${Number(row.sales || 0).toLocaleString("pt-BR")} venda(s)</span>
            <span>${Number(row.flex_units || 0).toLocaleString("pt-BR")} via Flex</span>
            <b>${money.format(row.revenue || 0)}</b>
            <strong class="${row.profit_amount === null || row.profit_amount === undefined ? "" : Number(row.profit_amount) >= 0 ? "profit-positive" : "profit-negative"}">
              ${row.profit_amount === null || row.profit_amount === undefined ? "Resultado sem custo completo" : `Resultado ${money.format(row.profit_amount)}`}
            </strong>
          </article>`).join("")}
        </div>` : `<div class="notice">Nenhuma venda deste SKU foi encontrada no período.</div>`}
      </section>
      ${paginationHtml("statisticsPage", pageInfo)}
      ${pageInfo.items.length ? `<div class="sku-history-sales">
        ${pageInfo.items.map((row) => `<article>
          ${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="${escapeAttr(row.product || row.sku)}" loading="lazy" />` : `<span class="statistics-thumb-empty"></span>`}
          <div><strong>${escapeText(row.product || "Produto vendido")}</strong><small>${formatDateBR(row.date)} · Pedido ${escapeText(row.order_id || "-")}</small></div>
          <span><small>Conta</small><strong>${escapeText(row.account || "-")}</strong></span>
          <span><small>Quantidade</small><strong>${Number(row.quantity || 0).toLocaleString("pt-BR")}</strong></span>
          <span><small>Valor unitário</small><strong>${money.format(row.unit_price || 0)}</strong></span>
          <span><small>Total</small><strong>${money.format(row.gross_amount || 0)}</strong></span>
          <span class="${row.flex ? "profit-positive" : ""}"><small>Envio</small><strong>${row.flex ? "Flex" : "Outra modalidade"}</strong></span>
          <span class="${row.profit_amount === null || row.profit_amount === undefined ? "" : Number(row.profit_amount) >= 0 ? "profit-positive" : "profit-negative"}">
            <small>Lucro / prejuízo</small>
            <strong>${row.profit_amount === null || row.profit_amount === undefined ? "Sem custo cadastrado" : `${money.format(row.profit_amount)} · ${Number(row.profit_percentage || 0).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`}</strong>
          </span>
        </article>`).join("")}
      </div>` : ""}
      ${paginationHtml("statisticsPage", pageInfo)}`;
    return;
  }
  if (isNoSales) {
    summary.innerHTML = `
      <article><small>SKUs ativos sem venda</small><strong>${Number(summaryData.skus || 0).toLocaleString("pt-BR")}</strong></article>
      <article><small>Anúncios ativos</small><strong>${Number(summaryData.active_listings || 0).toLocaleString("pt-BR")}</strong></article>
      <article><small>Contas analisadas</small><strong>${Number(summaryData.accounts || 0).toLocaleString("pt-BR")}</strong></article>
      <article><small>Unidades em estoque</small><strong>${Number(summaryData.stock_units || 0).toLocaleString("pt-BR")}</strong></article>
    `;
    const pageInfo = paginate(data.rows || [], state.statisticsPage, state.statisticsPageSize);
    state.statisticsPage = pageInfo.current;
    const warning = data.truncated
      ? `<div class="notice danger-notice">A consulta atingiu o limite configurado de pedidos. Reduza o período para garantir a conferência completa.</div>`
      : "";
    const messages = (data.warnings || []).map((message) => `<div class="notice warning-notice">${escapeText(message)}</div>`).join("");
    results.innerHTML = `${warning}${messages}<div class="notice">Disponibilidade: dias completos até esta consulta, considerando o anúncio ativo com estoque acompanhado há mais tempo no SKU. Datas antigas de reativação ou reposição não registradas permanecem desconhecidas. Preços são os valores atuais sincronizados.</div>${paginationHtml("statisticsPage", pageInfo)}${pageInfo.items.length ? `
      <div class="statistics-table no-sales-statistics-table report-cards-mobile" role="table" aria-label="SKUs ativos sem venda">
        <div class="statistics-table-head" role="row">
          <span>#</span><span>Produto, contas e anúncios</span><span>Anúncios e estoque</span><span>Última venda</span><span>Preços e margens atuais</span><span>Histórico e disponibilidade</span>
        </div>
        ${pageInfo.items.map((row, index) => `
          <article class="statistics-row" role="row">
            <strong class="statistics-rank">${pageInfo.start + index + 1}</strong>
            <div class="no-sales-product">
              <div class="statistics-product">
                ${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="${escapeAttr(row.product)}" loading="lazy" />` : `<span class="statistics-thumb-empty"></span>`}
                <span><strong title="${escapeAttr(row.product || "")}">${escapeText(row.product || "Produto sem título")}</strong><small>SKU ${escapeText(row.sku)}</small></span>
              </div>
              <span class="statistics-accounts">${(row.accounts || []).map((account) => `<em>${escapeText(account)}</em>`).join("")}</span>
              <span class="statistics-item-ids">${(row.item_ids || []).map((id) => `<em>${escapeText(id)}</em>`).join("")}</span>
            </div>
            <div class="no-sales-facts" data-label="Anúncios e estoque">
              <span><small>Anúncios ativos</small><strong>${Number(row.active_listings || 0).toLocaleString("pt-BR")}</strong></span>
              <span><small>Estoque</small><strong>${Number(row.current_stock || 0).toLocaleString("pt-BR")}</strong></span>
              <span><small>Tipos</small><strong>${escapeText((row.listing_types || []).join(" e ") || "-")}</strong></span>
            </div>
            <span class="no-sales-last-sale" data-label="Última venda">${row.last_sale_at ? formatDateBR(row.last_sale_at) : "Sem venda sincronizada"}</span>
            <div class="no-sales-prices" data-label="Preços e margens atuais">${skuCommercialHtml(row)}</div>
            <div class="no-sales-history" data-label="Histórico e disponibilidade">
              <strong>${row.available_days == null ? "Disponibilidade não registrada" : `${Number(row.available_days).toLocaleString("pt-BR")} dia(s) disponível com estoque`}</strong>
              ${row.available_since ? `<span>Desde ${formatDateBR(row.available_since)}</span>` : ""}
              <span>Primeira identificação: ${row.first_seen_at ? formatDateBR(row.first_seen_at) : "Não registrada"}</span>
              <span>Reativação: ${row.last_reactivated_at ? formatDateBR(row.last_reactivated_at) : "Não registrada"}</span>
              <span>Retorno de estoque: ${row.last_restocked_at ? formatDateBR(row.last_restocked_at) : "Não registrado"}</span>
              ${row.availability_note ? `<small>${escapeText(row.availability_note)}</small>` : ""}
            </div>
          </article>
        `).join("")}
      </div>
    ` : `<div class="notice">Nenhum SKU ativo sem venda corresponde aos filtros de período e disponibilidade.</div>`}${paginationHtml("statisticsPage", pageInfo)}`;
    return;
  }
  summary.innerHTML = `
    <article><small>Unidades vendidas</small><strong>${Number(summaryData.units || 0).toLocaleString("pt-BR")}</strong></article>
    <article><small>SKUs vendidos</small><strong>${Number(summaryData.skus || 0).toLocaleString("pt-BR")}</strong></article>
    <article><small>Pedidos</small><strong>${Number(summaryData.orders || 0).toLocaleString("pt-BR")}</strong></article>
    <article class="flex-stat"><small>Flex confirmado</small><strong>${Number(summaryData.flex_units || 0).toLocaleString("pt-BR")}</strong></article>
    <article class="unknown-stat"><small>Modalidade pendente</small><strong>${Number(summaryData.unknown_units || 0).toLocaleString("pt-BR")}</strong></article>
    <article><small>Valor dos itens</small><strong>${money.format(summaryData.revenue || 0)}</strong></article>
  `;
  const pageInfo = paginate(data.rows || [], state.statisticsPage, state.statisticsPageSize);
  state.statisticsPage = pageInfo.current;
  const warning = data.truncated
    ? `<div class="notice danger-notice">A consulta atingiu o limite configurado de pedidos. Reduza o período ou aumente MELI_STATISTICS_ORDERS_LIMIT no servidor.</div>`
    : "";
  const messages = (data.warnings || []).map((message) => `<div class="notice warning-notice">${escapeText(message)}</div>`).join("");
  results.innerHTML = `${warning}${messages}${paginationHtml("statisticsPage", pageInfo)}${pageInfo.items.length ? `
    <div class="statistics-table sku-statistics-table report-cards-mobile" role="table" aria-label="SKUs vendidos">
      <div class="statistics-table-head" role="row">
        <span>Posição</span><span>Produto e SKU</span><span>Contas</span><span>Unidades</span><span>Pedidos</span><span>Flex confirmado</span><span>Valor</span><span>Estoque ideal</span>
      </div>
      ${pageInfo.items.map((row, index) => `
        <article class="statistics-row" role="row">
          <strong class="statistics-rank">${pageInfo.start + index + 1}</strong>
          <div class="statistics-product">
            ${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="${escapeAttr(row.product)}" loading="lazy" />` : `<span class="statistics-thumb-empty"></span>`}
            <span><strong>${escapeText(row.product)}</strong><small>SKU ${escapeText(row.sku)}</small></span>
          </div>
          <span class="statistics-accounts" data-label="Contas">${(row.accounts || []).map((account) => `<em>${escapeText(account)}</em>`).join("")}</span>
          <strong class="statistics-units" data-label="Unidades">${Number(row.units || 0).toLocaleString("pt-BR")}</strong>
          <span data-label="Pedidos">${Number(row.orders || 0).toLocaleString("pt-BR")}</span>
          <span class="statistics-flex" data-label="Flex confirmado">${Number(row.flex_units || 0).toLocaleString("pt-BR")}</span>
          <strong data-label="Valor">${money.format(row.revenue || 0)}</strong>
          <button class="mini-button stock-calculator-button" type="button" data-stock-calculator="${pageInfo.start + index}">Calcular</button>
        </article>
      `).join("")}
    </div>
  ` : `<div class="notice">Nenhum SKU vendido corresponde aos filtros selecionados.</div>`}${paginationHtml("statisticsPage", pageInfo)}`;
}

function openStockCalculator(row) {
  if (!row || !state.statistics) return;
  document.querySelector("#stock-calculator-dialog")?.remove();
  const start = new Date(`${state.statistics.date_from}T00:00:00`);
  const end = new Date(`${state.statistics.date_to}T00:00:00`);
  const periodDays = Math.max(1, Math.round((end - start) / 86400000) + 1);
  const average = Number(row.units || 0) / periodDays;
  const dialog = document.createElement("dialog");
  dialog.id = "stock-calculator-dialog";
  dialog.className = "stock-calculator-dialog";
  dialog.innerHTML = `
    <form method="dialog" class="stock-calculator-card">
      <div class="stock-calculator-heading">
        <div><small>Planejamento por SKU</small><h3>${escapeText(row.sku || "Sem SKU")}</h3><p>${escapeText(row.product || "Produto")}</p></div>
        <button class="icon-button" type="button" data-close-stock-calculator aria-label="Fechar">×</button>
      </div>
      <div class="stock-calculator-baseline">
        <span><small>Período analisado</small><strong>${periodDays} dias</strong></span>
        <span><small>Unidades vendidas</small><strong>${Number(row.units || 0).toLocaleString("pt-BR")}</strong></span>
        <span><small>Média diária</small><strong>${average.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}</strong></span>
      </div>
      <div class="stock-calculator-fields">
        <label>Estoque atual<input name="current_stock" type="number" min="0" step="1" value="${Number(row.current_stock || 0)}" /></label>
        <label>Prazo de reposição (dias)<input name="lead_days" type="number" min="0" step="1" value="15" /></label>
        <label>Estoque de segurança (dias)<input name="safety_days" type="number" min="0" step="1" value="7" /></label>
        <label>Cobertura após reposição (dias)<input name="coverage_days" type="number" min="1" step="1" value="30" /></label>
      </div>
      <button class="primary" type="submit" value="calculate">Calcular estoque ideal</button>
      <div class="stock-calculator-result" aria-live="polite"></div>
    </form>`;
  document.body.appendChild(dialog);
  const calculate = () => {
    const form = dialog.querySelector("form");
    const current = Math.max(0, Number(form.elements.current_stock.value || 0));
    const lead = Math.max(0, Number(form.elements.lead_days.value || 0));
    const safety = Math.max(0, Number(form.elements.safety_days.value || 0));
    const coverage = Math.max(1, Number(form.elements.coverage_days.value || 1));
    const reorderPoint = Math.ceil(average * (lead + safety));
    const ideal = Math.ceil(average * (lead + safety + coverage));
    const purchase = Math.max(0, ideal - current);
    dialog.querySelector(".stock-calculator-result").innerHTML = `
      <span><small>Ponto de reposição</small><strong>${reorderPoint.toLocaleString("pt-BR")}</strong></span>
      <span><small>Estoque ideal</small><strong>${ideal.toLocaleString("pt-BR")}</strong></span>
      <span class="highlight"><small>Compra sugerida</small><strong>${purchase.toLocaleString("pt-BR")}</strong></span>
      <p>Baseado na média de ${average.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} unidade(s) por dia. Ajuste sazonalidade, promoções e múltiplos de compra antes de emitir o pedido.</p>`;
  };
  dialog.addEventListener("submit", (event) => {
    if (event.submitter?.value !== "calculate") return;
    event.preventDefault();
    calculate();
  });
  dialog.querySelector("[data-close-stock-calculator]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => dialog.remove());
  dialog.showModal();
  calculate();
}

function openProfitCalculator(item, context = "ads") {
  if (!item) return;
  document.querySelector("#profit-calculator-dialog")?.remove();
  const current = profitSimulationValues(item, item.price);
  const feeReady = current.feeRate !== null && current.feeRate < 1;
  const costReady = current.cost !== null;
  const dialog = document.createElement("dialog");
  dialog.id = "profit-calculator-dialog";
  dialog.className = "stock-calculator-dialog profit-calculator-dialog";
  dialog.innerHTML = `
    <form method="dialog" class="stock-calculator-card profit-calculator-card">
      <div class="stock-calculator-heading">
        <div>
          <small>Simulação sem alterar o anúncio</small>
          <h3>Calculadora de rentabilidade</h3>
          <p>${escapeText(item.title || item.id)}</p>
        </div>
        <button class="icon-button" type="button" data-close-profit-calculator aria-label="Fechar">×</button>
      </div>
      <div class="profit-calculator-identity">
        <span><small>Conta</small><strong>${escapeText(item.account || "-")}</strong></span>
        <span><small>SKU</small><strong>${escapeText(item.sku || "-")}</strong></span>
        <span><small>Anúncio ML</small><strong>${escapeText(item.id || "-")}</strong></span>
      </div>
      <div class="stock-calculator-baseline profit-calculator-baseline">
        <span><small>Preço atual</small><strong>${money.format(current.currentPrice)}</strong></span>
        <span><small>Tarifa atual</small><strong>${current.fee === null ? "Aguardando ML" : money.format(current.fee)}</strong></span>
        <span><small>Taxa efetiva</small><strong>${current.feeRate === null ? "-" : `${(current.feeRate * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`}</strong></span>
        <span><small>Frete estimado</small><strong>${money.format(current.shipping)}</strong></span>
        <span><small>Custo do SKU</small><strong>${current.cost === null ? "Não cadastrado" : money.format(current.cost)}</strong></span>
      </div>
      ${!feeReady ? `<div class="notice warning-notice">A tarifa oficial deste anúncio ainda não está disponível. A calculadora será liberada assim que a sincronização da tarifa terminar.</div>` : ""}
      ${!costReady ? `<div class="notice">Cadastre o custo deste SKU no menu Custos para calcular lucro, prejuízo e preço por margem. A simulação de valor líquido continua disponível.</div>` : ""}
      <div class="profit-calculator-fields">
        <label>
          Preço de venda simulado
          <span class="money-field clearable-field"><input name="sale_price" type="text" inputmode="decimal" value="${current.currentPrice.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}" ${feeReady ? "" : "disabled"} /><button type="button" data-clear-calculator="sale_price" aria-label="Limpar preço simulado">×</button></span>
          <small>Digite qualquer preço para atualizar a simulação imediatamente.</small>
        </label>
        <label>
          Margem líquida desejada
          <span class="percent-field clearable-field"><input name="desired_margin" type="text" inputmode="decimal" placeholder="Ex.: 20" ${feeReady && costReady ? "" : "disabled"} /><span>%</span><button type="button" data-clear-calculator="desired_margin" aria-label="Limpar margem desejada">×</button></span>
          <small>Preenche automaticamente o preço necessário. Aceita valores entre 0% e 99,99%.</small>
        </label>
      </div>
      <div class="profit-calculator-result" aria-live="polite"></div>
      <div class="profit-calculator-note">
        <strong>Como calculamos</strong>
        <span>A tarifa usa a taxa efetiva oficial já sincronizada para este anúncio. O frete permanece fixo porque peso e medidas não mudam nesta simulação.</span>
      </div>
      <div class="profit-calculator-actions">
        <button class="ghost" type="button" data-close-profit-calculator>Fechar</button>
        <button class="primary" type="button" data-use-simulated-price ${feeReady ? "" : "disabled"}>${context === "catalog" ? "Usar como novo preço" : "Levar para o ajuste em lote"}</button>
      </div>
    </form>`;
  document.body.appendChild(dialog);
  const form = dialog.querySelector("form");
  const priceInput = form.elements.sale_price;
  const marginInput = form.elements.desired_margin;
  const resultNode = dialog.querySelector(".profit-calculator-result");
  const useButton = dialog.querySelector("[data-use-simulated-price]");
  let simulatedPrice = current.currentPrice;

  const renderSimulation = (source = "price") => {
    let message = "";
    if (source === "margin") {
      const desired = parseLocalizedNumber(marginInput.value);
      if (!Number.isFinite(desired) || desired < 0 || desired >= 100) {
        message = "Informe uma margem entre 0% e 99,99%.";
      } else {
        const target = priceForDesiredProfitMargin(item, desired);
        if (target === null) {
          message = "Não foi possível calcular o preço: confira a tarifa oficial e o custo do SKU.";
        } else {
          simulatedPrice = target;
          priceInput.value = target.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
      }
    } else {
      const parsed = parseBrazilianMoney(priceInput.value);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        message = "Informe um preço de venda maior que zero.";
      } else {
        simulatedPrice = parsed;
      }
    }
    const values = profitSimulationValues(item, simulatedPrice);
    const tone = values.profitStatus === "profit" ? "profit-positive"
      : values.profitStatus === "loss" ? "profit-negative" : "profit-missing";
    useButton.disabled = !feeReady || Boolean(message);
    useButton.textContent = message ? "Corrija o valor informado" : `Usar ${money.format(simulatedPrice)} ${context === "catalog" ? "no catálogo" : "no ajuste em lote"}`;
    resultNode.innerHTML = `
      ${message ? `<p class="profit-calculator-validation">${escapeText(message)}</p>` : ""}
      <div class="profit-calculator-result-grid">
        <span><small>Preço simulado</small><strong>${money.format(values.price)}</strong></span>
        <span><small>Tarifa de venda</small><strong>${values.fee === null ? "-" : money.format(values.fee)}</strong><em>${values.feeRate === null ? "" : `${(values.feeRate * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`}</em></span>
        <span><small>Frete estimado ML</small><strong>${money.format(values.shipping)}</strong><em>valor fixo</em></span>
        <span><small>Valor líquido</small><strong>${values.net === null ? "-" : money.format(values.net)}</strong></span>
        <span><small>Custo do SKU</small><strong>${values.cost === null ? "Sem custo" : money.format(values.cost)}</strong></span>
        <span class="${tone}"><small>Lucro / prejuízo</small><strong>${values.profit === null ? "Sem custo cadastrado" : money.format(values.profit)}</strong><em>${values.profitPercentage === null ? "" : `${values.profitPercentage >= 0 ? "+" : ""}${values.profitPercentage.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`}</em></span>
      </div>`;
  };

  dialog.addEventListener("click", (event) => {
    const clear = event.target.closest("[data-clear-calculator]");
    if (!clear) return;
    const input = form.elements[clear.dataset.clearCalculator];
    if (!input || input.disabled) return;
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus({ preventScroll: true });
  });

  priceInput?.addEventListener("input", () => renderSimulation("price"));
  priceInput?.addEventListener("blur", () => {
    const price = parseBrazilianMoney(priceInput.value);
    if (Number.isFinite(price) && price > 0) priceInput.value = price.toLocaleString("pt-BR", {minimumFractionDigits:2, maximumFractionDigits:2});
  });
  marginInput?.addEventListener("input", () => {
    if (!marginInput.value.trim()) {
      renderSimulation("price");
      return;
    }
    renderSimulation("margin");
  });
  dialog.querySelectorAll("[data-close-profit-calculator]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });
  useButton.addEventListener("click", () => {
    if (context === "catalog") {
      const input = document.querySelector(`[data-catalog-price-input="${CSS.escape(item.id)}"]`);
      if (!input) return;
      input.value = simulatedPrice.toFixed(2);
      input.focus({ preventScroll: true });
      showToast("Preço simulado preenchido no catálogo. Revise e clique em Salvar preço.", "success");
      dialog.close();
      return;
    }
    const bulkRoot = document.querySelector("#ads-bulk-price");
    const mode = bulkRoot?.querySelector("[data-bulk-price-mode]");
    const value = bulkRoot?.querySelector("[data-bulk-price-value]");
    if (!bulkRoot || !mode || !value) return;
    state.adsSelectedIds.clear();
    state.adsSelectedIds.add(item.id);
    document.querySelectorAll("[data-select-ad]").forEach((checkbox) => {
      checkbox.checked = checkbox.dataset.selectAd === item.id;
      checkbox.closest(".ad-item")?.classList.toggle("selected", checkbox.checked);
    });
    mode.value = "fixed";
    value.value = simulatedPrice.toFixed(2);
    updateBulkPriceBar();
    bulkRoot.scrollIntoView({ block: "center", behavior: "auto" });
    value.focus();
    showToast("Preço preenchido em Definir valor. Revise a seleção e clique em Aplicar preços.", "success");
    dialog.close();
  });
  dialog.addEventListener("close", () => dialog.remove());
  dialog.showModal();
  renderSimulation("price");
}

async function loadStatistics() {
  const form = document.querySelector("#statistics-form");
  if (!form || !connectedAccounts().length) {
    state.statisticsLoading = false;
    return;
  }
  state.statisticsLoading = true;
  state.statisticsAttempted = true;
  state.statisticsProgress = "Preparando a consulta no servidor...";
  const actionId = beginManualAction("Gerando estatísticas", state.statisticsProgress);
  const requestToken = ++state.statisticsRequestToken;
  renderStatistics();
  try {
    const range = statisticsDateRange(form);
    if (form.elements.report_type?.value === "sku_history" && !form.elements.sku.value.trim()) {
      throw new Error("Informe um SKU específico para consultar o histórico.");
    }
    let job = await api("/api/statistics/query", {
      method: "POST",
      manualProgress: false,
      body: JSON.stringify({
        kind: form.elements.report_type?.value || "sku_sales",
        account: form.elements.account.value,
        sku: form.elements.sku.value,
        brand: form.elements.brand?.value || "",
        min_available_days: form.elements.report_type?.value === "no_sales" ? Number(form.elements.min_available_days?.value || 0) : 0,
        flex: form.elements.flex.value,
        ...range,
      }),
    });
    state.statisticsJobId = job.id || "";
    const reportDeadline = Date.now() + 60 * 60 * 1000; // 1 h; stalls are caught by pollReportJob
    while (["queued", "processing"].includes(job.status)) {
      if (requestToken !== state.statisticsRequestToken) return;
      state.statisticsProgress = job.message || "Consulta em andamento no servidor...";
      updateManualAction(actionId, {
        message: state.statisticsProgress,
        progress: Number.isFinite(Number(job.progress)) ? Number(job.progress) : null,
      });
      renderStatistics();
      await new Promise((resolve) => window.setTimeout(resolve, 1800));
      job = await pollReportJob(`/api/statistics/jobs/${encodeURIComponent(job.id)}`, reportDeadline);
    }
    if (job.status !== "completed" || !job.result) {
      throw new Error(job.message || "A consulta de estatísticas não foi concluída.");
    }
    if (requestToken !== state.statisticsRequestToken) return;
    state.statistics = job.result;
    finishManualAction(actionId, "success", "Estatísticas concluídas.");
    state.statisticsError = "";
    state.statisticsPage = 1;
  } catch (error) {
    finishManualAction(actionId, "error", error.message || "Não foi possível consultar as estatísticas.");
    state.statistics = null;
    state.statisticsError = error.message || "Não foi possível consultar as estatísticas.";
    showToast(error.message || "Não foi possível consultar as estatísticas.", "error");
  } finally {
    if (requestToken === state.statisticsRequestToken) {
      state.statisticsLoading = false;
      state.statisticsProgress = "";
      renderStatistics();
    }
  }
}

function updateSalesReportPeriodFields() {
  const form = document.querySelector("#sales-report-form");
  if (!form) return;
  const period = form.elements.period.value;
  form.querySelectorAll("[data-sales-date]").forEach((node) => { node.hidden = period !== "specific_date"; });
  form.querySelectorAll("[data-sales-custom]").forEach((node) => { node.hidden = period !== "custom"; });
}

function salesReimbursementPresentation(row) {
  const amount = Number(row.shipping_reimbursement_amount || 0);
  if (amount > 0) return { label: money.format(amount), className: "profit-positive", title: row.shipping_source || "Estorno confirmado" };
  if (!row.flex) return { label: money.format(0), className: "", title: "Não se aplica a esta modalidade" };
  if (row.shipping_reimbursement_status === "not_identified") {
    return { label: "Não identificado", className: "reimbursement-pending", title: row.shipping_source || "Pedido conciliado sem estorno identificado" };
  }
  return { label: "Aguardando conciliação", className: "reimbursement-pending", title: row.shipping_source || "O Mercado Livre ainda não disponibilizou o estorno" };
}

function renderSalesReport() {
  const form = document.querySelector("#sales-report-form");
  const feedback = document.querySelector("#sales-report-feedback");
  const summary = document.querySelector("#sales-report-summary");
  const results = document.querySelector("#sales-report-results");
  if (!form || !feedback || !summary || !results) return;
  const selected = form.elements.account.value || "all";
  form.elements.account.innerHTML = `<option value="all">Todas as contas</option>${connectedAccounts()
    .map((account) => `<option value="${escapeAttr(account.id || account.seller_id)}">${escapeText(account.nickname)}</option>`)
    .join("")}`;
  if ([...form.elements.account.options].some((option) => option.value === selected)) form.elements.account.value = selected;
  const today = new Date();
  if (!form.elements.specific_date.value) form.elements.specific_date.value = localDateValue(today);
  if (!form.elements.date_from.value) form.elements.date_from.value = localDateValue(new Date(today.getFullYear(), today.getMonth(), 1));
  if (!form.elements.date_to.value) form.elements.date_to.value = localDateValue(today);
  updateSalesReportPeriodFields();
  feedback.innerHTML = state.salesReportLoading
    ? `<div class="statistics-loading"><span></span><strong>${escapeText(state.salesReportProgress || "Consultando vendas oficiais...")}</strong></div>`
    : state.salesReportError ? `<div class="notice danger-notice">${escapeText(state.salesReportError)}</div>` : "";
  if (!state.salesReport) {
    summary.innerHTML = "";
    results.innerHTML = `<div class="notice">Use os filtros e clique em “Consultar vendas”. A consulta só é executada quando solicitada.</div>`;
    return;
  }
  const totals = state.salesReport.summary || {};
  summary.innerHTML = `
    <div class="sales-summary-row sales-summary-counts">
      <div><span>Itens vendidos</span><strong>${Number(totals.sales || 0).toLocaleString("pt-BR")}</strong></div>
      <div><span>Unidades</span><strong>${Number(totals.units || 0).toLocaleString("pt-BR")}</strong></div>
    </div>
    <div class="sales-summary-row sales-summary-money">
      <div><span>Valor vendido</span><strong>${money.format(totals.gross_amount || 0)}</strong></div>
      <div><span>Tarifas de venda</span><strong>${money.format(totals.percentage_fee_amount || 0)}</strong></div>
      <div><span>Custos fixos</span><strong>${money.format(totals.fixed_fee_amount || 0)}</strong></div>
      <div><span>Fretes debitados</span><strong>${money.format(totals.shipping_amount || 0)}</strong></div>
      <div class="profit-positive"><span>Estornos Flex</span><strong>${money.format(totals.shipping_reimbursement_amount || 0)}</strong></div>
      <div><span>Transportadora Flex</span><strong>${money.format(totals.flex_carrier_cost_amount || 0)}</strong></div>
      <div><span>Custo dos produtos</span><strong>${money.format(totals.cost_amount || 0)}</strong></div>
      <div><span>Valor líquido</span><strong>${money.format(totals.net_amount || 0)}</strong></div>
      <div class="${Number(totals.profit_amount || 0) >= 0 ? "profit-positive" : "profit-negative"}"><span>Lucro / prejuízo</span><strong>${money.format(totals.profit_amount || 0)}</strong><em>${totals.profit_percentage == null ? "Sem margem consolidada" : `${Number(totals.profit_percentage) >= 0 ? "+" : ""}${Number(totals.profit_percentage).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`}</em></div>
    </div>`;
  const pageInfo = paginate(state.salesReport.rows || [], state.salesReportPage, state.salesReportPageSize);
  state.salesReportPage = pageInfo.current;
  results.innerHTML = `${paginationHtml("salesReportPage", pageInfo)}
    <div class="sales-report-table">
      ${pageInfo.items.map((row) => {
        const reimbursement = salesReimbursementPresentation(row);
        return `
        <article class="sales-report-row">
          ${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="" loading="lazy" />` : `<span class="statistics-thumb-empty"></span>`}
          <div class="sales-report-product"><div class="sales-report-product-title"><strong>${escapeText(row.product)}</strong>${row.flex ? `<span class="sales-flex-badge">FLEX</span>` : ""}</div><small>${escapeText(row.account)} · SKU ${escapeText(row.sku)} · ${escapeText(orderLabel(row))}</small><small>${formatDateBR(saleDisplayDate(row))}</small></div>
          <span class="sales-value"><small>Qtd.</small><strong>${Number(row.quantity || 0)}</strong></span>
          <span class="sales-value"><small>Venda</small><strong>${money.format(row.gross_amount || 0)}</strong></span>
          <span class="sales-value"><small>Tarifa de venda</small><strong>${row.percentage_fee_amount == null ? "Não disponível" : money.format(row.percentage_fee_amount)}</strong></span>
          <span class="sales-value"><small>Custo fixo</small><strong>${row.fixed_fee_amount == null ? "Não disponível" : money.format(row.fixed_fee_amount)}</strong></span>
          <span class="sales-value"><small>Frete</small><strong>${row.shipping_amount == null ? "Não disponível" : money.format(row.shipping_amount)}</strong></span>
          <span class="sales-value ${reimbursement.className}" title="${escapeAttr(reimbursement.title)}"><small>Estorno</small><strong>${escapeText(reimbursement.label)}</strong></span>
          <span class="sales-value"><small>Transportadora Flex</small><strong>${row.flex ? money.format(row.flex_carrier_cost_amount || 0) : "Não se aplica"}</strong></span>
          <span class="sales-value"><small>Líquido</small><strong>${row.net_amount == null ? "Calculando" : money.format(row.net_amount)}</strong></span>
          <span class="sales-value"><small>Custo</small><strong>${row.cost_amount == null ? "Sem custo" : money.format(row.cost_amount)}</strong></span>
          <span class="sales-value ${row.profit_status === "profit" ? "profit-positive" : row.profit_status === "loss" ? "profit-negative" : ""}"><small>Resultado</small><strong>${row.profit_amount == null ? "Sem custo" : money.format(row.profit_amount)}</strong><em>${row.profit_percentage == null ? "" : `${row.profit_percentage >= 0 ? "+" : ""}${Number(row.profit_percentage).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`}</em></span>
        </article>`;
      }).join("") || `<div class="notice">Nenhuma venda encontrada no período.</div>`}
    </div>${paginationHtml("salesReportPage", pageInfo)}`;
}

async function loadSalesReport() {
  const form = document.querySelector("#sales-report-form");
  if (!form || state.salesReportLoading) return;
  state.salesReportLoading = true;
  state.salesReportError = "";
  state.salesReportProgress = "Preparando a consulta no servidor...";
  renderSalesReport();
  const actionId = beginManualAction("Relatório de vendas", state.salesReportProgress);
  try {
    const range = statisticsDateRange(form);
    let job = await api("/api/sales-report/query", {
      method: "POST",
      manualProgress: false,
      body: JSON.stringify({
        account: form.elements.account.value,
        flex_carrier_cost: form.elements.flex_carrier_cost.value,
        shipping_method: form.elements.shipping_method.value,
        brand: form.elements.brand.value,
        sku: form.elements.sku.value,
        ...range,
      }),
    });
    state.salesReportJobId = job.id || "";
    const reportDeadline = Date.now() + 60 * 60 * 1000; // 1 h; stalls are caught by pollReportJob
    while (["queued", "processing"].includes(job.status)) {
      state.salesReportProgress = job.message || "Consultando vendas oficiais...";
      updateManualAction(actionId, { message: state.salesReportProgress, progress: Number(job.progress || 0) });
      renderSalesReport();
      await new Promise((resolve) => setTimeout(resolve, 1600));
      job = await pollReportJob(`/api/statistics/jobs/${encodeURIComponent(job.id)}`, reportDeadline);
    }
    if (job.status !== "completed" || !job.result) throw new Error(job.message || "O relatório não foi concluído.");
    state.salesReport = job.result;
    state.salesReportPage = 1;
    finishManualAction(actionId, "success", "Relatório de vendas concluído.");
  } catch (error) {
    state.salesReport = null;
    state.salesReportError = error.message || "Não foi possível consultar as vendas.";
    finishManualAction(actionId, "error", state.salesReportError);
  } finally {
    state.salesReportLoading = false;
    state.salesReportProgress = "";
    renderSalesReport();
  }
}

function skuCommercialHtml(row) {
  const price = value => value == null ? '—' : money.format(value);
  const margin = value => value == null ? 'Margem indisponível' : `${Number(value).toLocaleString('pt-BR', {maximumFractionDigits:2})}% de margem`;
  return `<div class="sku-commercial"><small>Custo atual <b>${price(row.sku_cost)}</b></small>${[['classic','Clássico'],['premium','Premium']].map(([key,label])=>`<div title="${escapeAttr(row[key+'_reference'] || 'Sem anúncio de referência')}"><span>${label}</span><b>${row[key+'_original_price'] > row[key+'_price'] ? `<del class="goal-original-price" title="Preço original do anúncio base">${price(row[key+'_original_price'])}</del> ` : ""}${price(row[key+'_price'])}</b>${Object.prototype.hasOwnProperty.call(row, key+'_original_margin') ? `<span class="goal-margins"><small title="Estimativa no preço original, usando custo, taxa proporcional e frete atuais">Original <b>${row[key+'_original_margin'] == null ? '—' : Number(row[key+'_original_margin']).toLocaleString('pt-BR',{maximumFractionDigits:2})+'%'}</b></small><small class="${Number(row[key+'_margin']) > 0 ? 'profit-positive' : ''}" title="${escapeAttr(row[key+'_margin_reason'] || '')}">Atual <b>${row[key+'_margin'] == null ? '—' : Number(row[key+'_margin']).toLocaleString('pt-BR',{maximumFractionDigits:2})+'%'}</b></small><small>Mínima <b>${row[key+'_minimum_margin'] == null ? 'Não definida' : Number(row[key+'_minimum_margin']).toLocaleString('pt-BR',{maximumFractionDigits:2})+'%'}</b></small></span>` : `<small class="${row[key+'_margin'] == null || Number(row[key+'_margin']) === 0 ? '' : Number(row[key+'_margin']) > 0 ? 'profit-positive' : 'profit-negative'}" title="${escapeAttr(row[key+'_margin_reason'] || '')}">${row[key+'_margin'] == null && row[key+'_margin_reason'] ? escapeText(row[key+'_margin_reason']) : margin(row[key+'_margin'])}</small>`}</div>`).join('')}</div>`;
}

function replenishmentFilters(form) {
  return {general_replenishment: state.reportsSection === 'replenishment',
    ...Object.fromEntries(['stock_min','stock_max','min_units','margin_min','product','sku','cost_filter'].map(name=>[name,form.elements[name].value]))};
}

function updateBrandSalesReportPeriodFields() {
  const form = document.querySelector("#brand-sales-report-form");
  if (!form) return;
  const period = form.elements.period.value;
  form.querySelectorAll("[data-brand-sales-date]").forEach((node) => { node.hidden = period !== "specific_date"; });
  form.querySelectorAll("[data-brand-sales-custom]").forEach((node) => { node.hidden = period !== "custom"; });
}

function brandReportRecommendationClass(value) {
  if (value === "Repor agora") return "urgent";
  if (value === "Planejar reposição") return "planning";
  if (value === "Rever preço ou custo") return "review";
  if (value === "Estoque suficiente") return "healthy";
  return "idle";
}

function renderBrandSalesReport() {
  const form = document.querySelector("#brand-sales-report-form");
  const feedback = document.querySelector("#brand-sales-report-feedback");
  const summary = document.querySelector("#brand-sales-report-summary");
  const results = document.querySelector("#brand-sales-report-results");
  if (!form || !feedback || !summary || !results) return;

  const general = state.reportsSection === 'replenishment';
  form.elements.brand.required = !general;
  form.querySelectorAll('[data-replenishment]').forEach(n=>n.hidden=!general);
  document.querySelector('.brand-sales-report-panel h2').textContent = general ? 'Reposição geral de estoque' : 'Vendas por marca';
  form.querySelector('[type="submit"]').textContent = general ? 'Analisar reposição' : 'Analisar marca';
  if (state.brandSalesReport && Boolean(state.brandSalesReport.general_replenishment) !== general) {
    state.brandSalesReport = null;
    state.brandSalesReportJobId = '';
  }

  const selectedAccount = form.elements.account.value || "all";
  form.elements.account.innerHTML = `<option value="all">Todas as contas</option>${connectedAccounts()
    .map((account) => `<option value="${escapeAttr(account.id || account.seller_id)}">${escapeText(account.nickname)}</option>`)
    .join("")}`;
  if ([...form.elements.account.options].some((option) => option.value === selectedAccount)) {
    form.elements.account.value = selectedAccount;
  }
  const brands = [...new Set((state.data?.catalog || [])
    .map((item) => String(item.brand || "").trim())
    .filter(Boolean))]
    .sort((left, right) => left.localeCompare(right, "pt-BR", { sensitivity: "base" }));
  const brandOptions = document.querySelector("#brand-sales-options");
  if (brandOptions) brandOptions.innerHTML = brands.map((brand) => `<option value="${escapeAttr(brand)}"></option>`).join("");

  const today = new Date();
  if (!form.elements.specific_date.value) form.elements.specific_date.value = localDateValue(today);
  if (!form.elements.date_from.value) form.elements.date_from.value = localDateValue(new Date(today.getFullYear(), today.getMonth(), 1));
  if (!form.elements.date_to.value) form.elements.date_to.value = localDateValue(today);
  updateBrandSalesReportPeriodFields();

  feedback.innerHTML = state.brandSalesReportLoading
    ? `<div class="statistics-loading"><span></span><strong>${escapeText(state.brandSalesReportProgress || "Analisando vendas e estoque da marca...")}</strong></div>`
    : state.brandSalesReportError
      ? `<div class="notice danger-notice">${escapeText(state.brandSalesReportError)}</div>`
      : "";
  if (!state.brandSalesReport) {
    summary.innerHTML = "";
    results.innerHTML = `<div class="notice">Selecione o período e os filtros para comparar vendas e reposição. Na reposição geral, deixe a marca vazia para incluir todas. Estoque: maior quantidade anunciada por SKU, sem somar cópias. Margens sobre o valor líquido após tarifas e frete; dados ausentes ficam indisponíveis.</div>`;
    return;
  }

  const data = state.brandSalesReport;
  const totals = data.summary || {};
  const totalProfit = Number(totals.profit_amount || 0);
  const totalMargin = totals.profit_percentage;
  summary.innerHTML = `
    <div><span>SKUs analisados</span><strong>${Number(totals.skus || 0).toLocaleString("pt-BR")}</strong><small>${Number(totals.skus_with_sales || 0).toLocaleString("pt-BR")} com venda</small></div>
    <div><span>Unidades vendidas</span><strong>${Number(totals.units || 0).toLocaleString("pt-BR")}</strong></div>
    <div><span>Valor vendido</span><strong>${money.format(totals.gross_amount || 0)}</strong></div>
    <div><span>Valor líquido</span><strong>${money.format(totals.net_amount || 0)}</strong></div>
    <div class="${totalProfit >= 0 ? "profit-positive" : "profit-negative"}"><span>Resultado conhecido</span><strong>${money.format(totalProfit)}</strong><small>${totalMargin == null ? "Margem incompleta" : `${totalMargin >= 0 ? "+" : ""}${Number(totalMargin).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`}</small></div>
    <div><span>Estoque anunciado</span><strong>${Number(totals.current_stock || 0).toLocaleString("pt-BR")}</strong></div>
    <div class="replenishment-total"><span>Reposição sugerida</span><strong>${Number(totals.suggested_reorder || 0).toLocaleString("pt-BR")}</strong><small>para ${Number(data.coverage_days || 30)} dias</small></div>
    <div><span>Custos completos</span><strong>${Number(totals.costed_skus || 0).toLocaleString("pt-BR")} / ${Number(totals.skus || 0).toLocaleString("pt-BR")}</strong></div>`;

  const pageInfo = paginate(data.rows || [], state.brandSalesReportPage, state.brandSalesReportPageSize);
  state.brandSalesReportPage = pageInfo.current;
  const warning = data.truncated
    ? `<div class="notice warning-notice">A API atingiu o limite de pedidos configurado. Reduza o período para uma análise integral.</div>`
    : "";
  const messages = (data.warnings || []).map((message) => `<div class="notice">${escapeText(message)}</div>`).join("");
  if (general) {
    results.innerHTML = `${warning}${messages}<p class="report-method-note">Estoque anunciado: maior saldo por SKU entre os anúncios filtrados, sem somar cópias. Margem do período: lucro ÷ valor líquido das vendas. Preços e custos atuais são referências sincronizadas.</p>${paginationHtml("brandSalesReportPage", pageInfo)}
      <div class="brand-report-table-wrap"><table class="brand-report-table replenishment-table"><thead><tr><th>SKU / Produto · valores atuais</th><th>Estoque</th><th>Vendidas no período</th><th>Margem no período</th><th>Cobertura</th><th>Reposição sugerida</th><th>Última venda</th></tr></thead><tbody>
      ${pageInfo.items.map(row=>`<tr><td><strong>${escapeText(row.sku)}</strong><small>${escapeText(row.product)}</small><small>${escapeText(row.brand)} · ${escapeText(row.accounts_label)}</small>${skuCommercialHtml(row)}</td>
        <td><strong>${row.current_stock}</strong></td><td><strong>${row.units}</strong><small>${row.orders} pedido(s)</small></td>
        <td>${row.profit_percentage == null ? 'Indisponível' : `${Number(row.profit_percentage).toLocaleString('pt-BR',{maximumFractionDigits:2})}%`}</td>
        <td>${row.coverage_days == null ? 'Sem giro' : `${row.coverage_days} dias`}</td>
        <td><strong>${row.suggested_reorder || 0} un.</strong><small>${escapeText(row.recommendation || '')}</small></td>
        <td>${row.last_sale_at ? formatDateBR(row.last_sale_at) : 'Sem venda'}</td></tr>`).join('') || '<tr><td colspan="7">Nenhum SKU corresponde aos filtros.</td></tr>'}
      </tbody></table></div>${paginationHtml("brandSalesReportPage", pageInfo)}`;
    return;
  }
  results.innerHTML = `${warning}${messages}${paginationHtml("brandSalesReportPage", pageInfo)}
    <div class="brand-report-table-wrap">
      <table class="brand-report-table">
        <thead><tr>
          <th>SKU / Produto</th><th>Estoque</th><th>Pedidos</th><th>Unidades</th><th>Média/dia</th>
          <th>Venda</th><th>Tarifa</th><th>Custo fixo</th><th>Frete</th><th>Estorno</th><th>Líquido</th><th>Custo</th>
          <th>Resultado</th><th>Margem</th><th>Última venda</th><th>Cobertura</th><th>Reposição</th>
        </tr></thead>
        <tbody>${pageInfo.items.map((row) => `
          <tr>
            <td class="brand-report-product">
              ${row.thumbnail ? `<img src="${escapeAttr(row.thumbnail)}" alt="" loading="lazy" />` : `<span class="statistics-thumb-empty"></span>`}
              <span><strong>${escapeText(row.sku)}</strong><small>${escapeText(row.product)}</small><em>${escapeText(row.accounts_label || "")}</em>${skuCommercialHtml(row)}</span>
            </td>
            <td><strong>${Number(row.current_stock || 0).toLocaleString("pt-BR")}</strong></td>
            <td>${Number(row.orders || 0).toLocaleString("pt-BR")}</td>
            <td><strong>${Number(row.units || 0).toLocaleString("pt-BR")}</strong></td>
            <td>${Number(row.average_daily_units || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}</td>
            <td>${money.format(row.gross_amount || 0)}</td>
            <td>${row.percentage_fee_amount == null ? "Incompleta" : money.format(row.percentage_fee_amount)}</td>
            <td>${row.fixed_fee_amount == null ? "Incompleto" : money.format(row.fixed_fee_amount)}</td>
            <td>${row.shipping_amount == null ? "Incompleto" : money.format(row.shipping_amount)}</td>
            <td class="${Number(row.shipping_reimbursement_amount || 0) > 0 ? "profit-positive" : ""}">${money.format(row.shipping_reimbursement_amount || 0)}</td>
            <td>${row.net_amount == null ? "Incompleto" : money.format(row.net_amount)}</td>
            <td>${row.cost_amount == null ? `<span class="missing-data">Sem custo</span>` : money.format(row.cost_amount)}</td>
            <td class="${row.profit_status === "profit" ? "profit-positive" : row.profit_status === "loss" ? "profit-negative" : ""}">${row.profit_amount == null ? "Sem custo" : money.format(row.profit_amount)}</td>
            <td class="${Number(row.profit_percentage || 0) >= 0 ? "profit-positive" : "profit-negative"}">${row.profit_percentage == null ? "-" : `${row.profit_percentage >= 0 ? "+" : ""}${Number(row.profit_percentage).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`}</td>
            <td>${row.last_sale_at ? formatDateBR(row.last_sale_at) : "Sem venda"}${row.days_since_last_sale == null ? "" : `<small>${row.days_since_last_sale} dia(s)</small>`}</td>
            <td>${row.coverage_days == null ? "Sem giro" : `${Number(row.coverage_days).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} dias`}</td>
            <td><span class="replenishment-badge ${brandReportRecommendationClass(row.recommendation)}">${escapeText(row.recommendation)}</span><strong>${Number(row.suggested_reorder || 0).toLocaleString("pt-BR")} un.</strong></td>
          </tr>`).join("")}</tbody>
      </table>
    </div>${paginationHtml("brandSalesReportPage", pageInfo)}`;
}

async function loadBrandSalesReport() {
  const form = document.querySelector("#brand-sales-report-form");
  if (!form || state.brandSalesReportLoading) return;
  const brand = form.elements.brand.value.trim();
  if (!brand && state.reportsSection !== "replenishment") {
    state.brandSalesReportError = "Informe uma marca para analisar.";
    renderBrandSalesReport();
    return;
  }
  state.brandSalesReportLoading = true;
  state.brandSalesReportError = "";
  state.brandSalesReportProgress = "Preparando a análise da marca...";
  renderBrandSalesReport();
  const actionId = beginManualAction("Relatório por marca", state.brandSalesReportProgress);
  try {
    const range = statisticsDateRange(form);
    let job = await api("/api/brand-sales-report/query", {
      method: "POST",
      manualProgress: false,
      body: JSON.stringify({
        brand,
        account: form.elements.account.value,
        ml_status: form.elements.ml_status.value,
        coverage_days: form.elements.coverage_days.value,
        ...replenishmentFilters(form),
        ...range,
      }),
    });
    state.brandSalesReportJobId = job.id || "";
    const reportDeadline = Date.now() + 60 * 60 * 1000; // 1 h; stalls are caught by pollReportJob
    while (["queued", "processing"].includes(job.status)) {
      state.brandSalesReportProgress = job.message || "Analisando vendas e estoque da marca...";
      updateManualAction(actionId, { message: state.brandSalesReportProgress, progress: Number(job.progress || 0) });
      renderBrandSalesReport();
      await new Promise((resolve) => setTimeout(resolve, 1600));
      job = await pollReportJob(`/api/statistics/jobs/${encodeURIComponent(job.id)}`, reportDeadline);
    }
    if (job.status !== "completed" || !job.result) throw new Error(job.message || "O relatório não foi concluído.");
    state.brandSalesReport = job.result;
    state.brandSalesReportPage = 1;
    finishManualAction(actionId, "success", `Análise da marca ${brand} concluída.`);
  } catch (error) {
    state.brandSalesReport = null;
    state.brandSalesReportError = error.message || "Não foi possível analisar a marca.";
    finishManualAction(actionId, "error", state.brandSalesReportError);
  } finally {
    state.brandSalesReportLoading = false;
    state.brandSalesReportProgress = "";
    renderBrandSalesReport();
  }
}

function currentReportFilters(reportType, button) {
  if (reportType === "sales_goals") return window.salesGoalsPage.filters();
  if (reportType === "price_changes") {
    const filters = priceChangeFilters();
    if (button?.dataset.exportGroup === "detail") filters.group = "detail";
    return filters;
  }
  if (reportType === "dashboard_catalog") return {};
  if (reportType === "dashboard_stock") {
    return {
      account: state.dashboardStockAccount || "all",
      period: state.stockPeriod,
      date_from: state.stockCustomDate,
      date_to: state.stockCustomEndDate,
    };
  }
  if (reportType === "customers") {
    return Object.fromEntries(customerQueryParams().entries());
  }
  if (reportType === "purchases") {
    return purchaseRequestFromForm();
  }
  if (reportType === "sales") {
    const form = document.querySelector("#sales-report-form");
    return {
      account: form.elements.account.value,
      flex_carrier_cost: form.elements.flex_carrier_cost.value,
      shipping_method: form.elements.shipping_method.value,
      brand: form.elements.brand.value,
      sku: form.elements.sku.value,
      ...statisticsDateRange(form),
    };
  }
  if (reportType === "statistics") {
    const form = document.querySelector("#statistics-form");
    return {
      account: form.elements.account.value,
      kind: form.elements.report_type?.value || "sku_sales",
      sku: form.elements.sku.value,
      brand: form.elements.brand?.value || "",
      min_available_days: form.elements.report_type?.value === "no_sales" ? Number(form.elements.min_available_days?.value || 0) : 0,
      flex: form.elements.flex.value,
      ...statisticsDateRange(form),
    };
  }
  if (reportType === "brand_sales") {
    const form = document.querySelector("#brand-sales-report-form");
    return {
      brand: form.elements.brand.value,
      account: form.elements.account.value,
      ml_status: form.elements.ml_status.value,
      coverage_days: form.elements.coverage_days.value,
      ...replenishmentFilters(form),
      ...statisticsDateRange(form),
    };
  }
  if (reportType === "catalog") {
    return {
      account: state.catalogAccount,
      search: state.catalogSearch,
      status: state.filter,
      ml_status: state.catalogMlStatus,
      stock: state.catalogStock,
      sales: state.catalogSales,
      no_sale_days: state.catalogNoSaleDays,
    };
  }
  if (reportType === "equalization") {
    return {
      report_mode: state.equalizationType,
      account: state.equalizationAccount,
      ml_status: state.equalizationStatus,
      modality: state.equalizationModality,
      search: state.equalizationSearch,
    };
  }
  return {
    account: state.adsAccount,
    official_store: state.adsOfficialStore,
    product: state.adsProduct,
    brand: state.adsBrand,
    sku: state.adsSku,
    code: state.adsCode,
    ml_status: state.adsStatus,
    listing_type: state.adsListingType,
    catalog: state.adsCatalog,
    flex: state.adsFlex,
    availability: state.adsAvailability,
    profit: state.adsProfit,
  };
}

async function downloadReport(button) {
  const reportType = button.dataset.exportReport;
  const format = button.dataset.exportFormat;
  const original = button.textContent;
  button.disabled = true;
  button.textContent = "Gerando...";
  const actionId = beginManualAction("Gerando relatório", "Preparando os dados do relatório...");
  try {
    const started = await api("/api/reports/export", {
      manualProgress: false, retryPrompt: false, timeoutMs: 20000,
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        report_type: reportType,
        format,
        filters: currentReportFilters(reportType, button),
        statistics_job_id: reportType === "statistics"
          ? state.statisticsJobId
          : reportType === "sales"
            ? state.salesReportJobId
            : reportType === "brand_sales"
              ? state.brandSalesReportJobId
              : reportType === "purchases"
                ? state.purchaseJobId
                : "",
      }),
    });
    let reportJob = started;
    const reportDeadline = Date.now() + 60 * 60 * 1000; // 1 h; stalls are caught by pollReportJob
    while (["queued", "processing"].includes(reportJob.status)) {
      button.textContent = reportJob.row_count
        ? `Gerando ${Number(reportJob.row_count).toLocaleString("pt-BR")} linhas...`
        : "Preparando relatório...";
      await new Promise((resolve) => setTimeout(resolve, 1200));
      reportJob = await pollReportJob(`/api/reports/jobs/${encodeURIComponent(started.id)}`, reportDeadline);
      updateManualAction(actionId, {
        message: reportJob.message || "Gerando relatório...",
        progress: Number.isFinite(Number(reportJob.progress)) ? Number(reportJob.progress) : null,
      });
    }
    if (reportJob.status !== "completed") {
      throw new Error(reportJob.message || "Não foi possível gerar o relatório.");
    }
    button.textContent = "Baixando...";
    const downloadResponse = await fetch(`/api/reports/jobs/${encodeURIComponent(started.id)}?download=1`, {
      credentials: "same-origin",
    });
    if (!downloadResponse.ok) {
      const error = await downloadResponse.json().catch(() => ({}));
      throw new Error(error.error || "Não foi possível baixar o relatório concluído.");
    }
    const blob = await downloadResponse.blob();
    const disposition = downloadResponse.headers.get("Content-Disposition") || "";
    const filename = disposition.match(/filename="?([^";]+)"?/i)?.[1] || `competidor-${reportType}.${format}`;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    finishManualAction(actionId, "success", "Relatório pronto e baixado.");
    showToast(`Relatório ${format === "pdf" ? "PDF" : "Excel"} gerado com os filtros atuais.`);
  } catch (error) {
    finishManualAction(actionId, "error", error.message || "Não foi possível gerar o relatório.");
    showToast(error.message || "Não foi possível gerar o relatório.", "error");
  } finally {
    button.disabled = false;
    button.textContent = original;
  }
}

async function refreshMediaReport(button, kind) {
  const progress = document.querySelector("#media-report-progress");
  const isPhotos = kind === "photos";
  const isDescriptions = kind === "descriptions";
  const title = isPhotos ? "Sincronizando fotos" : isDescriptions ? "Conferindo descrições" : "Conferindo Clips";
  button.disabled = true;
  if (progress) {
    progress.hidden = false;
    progress.innerHTML = `<strong>${title}</strong><span>Preparando anúncios filtrados...</span><div><i style="width:0%"></i></div>`;
  }
  try {
    const queued = await api(`/api/reports/${kind}/refresh`, {
      method: "POST",
      body: JSON.stringify({
        account: state.equalizationAccount,
        ml_status: state.equalizationStatus,
        search: state.equalizationSearch,
      }),
    });
    const result = await waitForAsyncOperation(queued, (message, job) => {
      const percent = Math.max(0, Math.min(100, Number(job?.percent || 0)));
      if (progress) progress.innerHTML = `<strong>${title} · ${percent.toLocaleString("pt-BR")}%</strong><span>${escapeText(message || "Processando...")}</span><div><i style="width:${percent}%"></i></div>`;
    }, 4 * 60 * 60 * 1000);
    await loadCatalogInBackground(true);
    renderEqualizationReports();
    showToast(isPhotos
      ? `${Number(result.below_twelve || 0).toLocaleString("pt-BR")} anúncio(s) possuem menos de 12 fotos.`
      : isDescriptions ? `${Number(result.missing || 0).toLocaleString("pt-BR")} anúncio(s) sem descrição confirmado(s).`
      : `${Number(result.missing || 0).toLocaleString("pt-BR")} anúncio(s) com Clip pendente confirmado(s).`);
  } catch (error) {
    showToast(error.message || (isPhotos ? "Não foi possível sincronizar as fotos." : isDescriptions ? "Não foi possível conferir as descrições." : "Não foi possível conferir os Clips."), "error");
  } finally {
    button.disabled = false;
    if (progress) progress.hidden = true;
  }
}

async function downloadBulkSpreadsheet() {
  const button = document.querySelector("#download-bulk-sheet");
  const original = button.textContent;
  button.disabled = true;
  button.textContent = "Gerando...";
  const actionId = beginManualAction("Gerando planilha", "Organizando anúncios filtrados...");
  try {
    const response = await fetch("/api/spreadsheet/template", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filters: currentReportFilters("ads") }),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || "Não foi possível gerar a planilha.");
    }
    const initial = await response.json();
    if (!response.ok) throw new Error(initial.error || "Não foi possível gerar a planilha.");
    let job = initial;
    while (!["completed", "error"].includes(job.status)) {
      state.spreadsheetProgress = { progress: Number(job.progress || 0), message: job.message || "Gerando planilha..." };
      updateManualAction(actionId, { progress: Number(job.progress || 0), message: job.message || "Gerando planilha..." });
      renderSpreadsheetPreview();
      await new Promise((resolve) => setTimeout(resolve, 900));
      const poll = await fetch(`/api/spreadsheet/jobs/${encodeURIComponent(job.id)}`, { credentials: "same-origin" });
      job = await poll.json();
      if (!poll.ok) throw new Error(job.error || "Não foi possível acompanhar a planilha.");
    }
    if (job.status === "error") throw new Error(job.message || "Não foi possível gerar a planilha.");
    state.spreadsheetProgress = { progress: 100, message: "Planilha pronta para baixar." };
    renderSpreadsheetPreview();
    const downloadResponse = await fetch(job.download_url, { credentials: "same-origin" });
    if (!downloadResponse.ok) throw new Error("Não foi possível baixar a planilha concluída.");
    const blob = await downloadResponse.blob();
    const disposition = downloadResponse.headers.get("Content-Disposition") || "";
    const filename = disposition.match(/filename="?([^";]+)"?/i)?.[1] || job.filename || "competidor-edicao-anuncios.xlsx";
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    finishManualAction(actionId, "success", "Planilha pronta e baixada.");
    showToast("Planilha de edição gerada com os filtros atuais.");
  } catch (error) {
    finishManualAction(actionId, "error", error.message || "Não foi possível gerar a planilha.");
    showToast(error.message || "Não foi possível gerar a planilha.", "error");
  } finally {
    state.spreadsheetProgress = null;
    renderSpreadsheetPreview();
    button.disabled = false;
    button.textContent = original;
  }
}

function fileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || "").split(",")[1] || "");
    reader.onerror = () => reject(new Error("Não foi possível ler a planilha selecionada."));
    reader.readAsDataURL(file);
  });
}

function renderSpreadsheetPreview() {
  const root = document.querySelector("#spreadsheet-preview");
  if (!root) return;
  const preview = state.spreadsheetPreview;
  if (state.spreadsheetProgress) {
    const progress = Math.max(0, Math.min(100, Number(state.spreadsheetProgress.progress || 0)));
    root.innerHTML = `<section class="spreadsheet-review spreadsheet-progress"><div class="spreadsheet-review-head"><div><small>Processamento em segundo plano</small><strong>${escapeText(state.spreadsheetProgress.message || "Processando planilha...")}</strong></div><span>${progress}%</span></div><div class="job-progress-track"><span style="width:${progress}%"></span></div><small>Você pode continuar usando a aplicação enquanto este trabalho é concluído.</small></section>`;
    return;
  }
  if (!preview) {
    root.innerHTML = "";
    return;
  }
  root.innerHTML = `
    <section class="spreadsheet-review">
      <div class="spreadsheet-review-head">
        <div><small>Pré-validação da planilha</small><strong>${Number(preview.ready || 0)} alteração(ões) pronta(s)</strong></div>
        <span class="badge ${preview.invalid ? "losing" : "winning"}">${Number(preview.invalid || 0)} inválida(s)</span>
      </div>
      ${preview.changes?.length ? `<div class="spreadsheet-change-list">${preview.changes.slice(0, 20).map((row) => `
        <article><strong>${escapeText(row.item_id)}</strong><span>${escapeText(row.account)}</span><small>${Object.keys(row.changes || {}).map((key) => escapeText(key)).join(" · ")}</small></article>
      `).join("")}</div>` : ""}
      ${preview.errors?.length ? `<div class="notice danger-notice">${preview.errors.slice(0, 20).map((row) => `<p><strong>Linha ${row.row || "-"}${row.item_id ? ` · ${escapeText(row.item_id)}` : ""}:</strong> ${escapeText(row.error)}</p>`).join("")}</div>` : ""}
      <div class="form-actions">
        <button class="mini-button success-button" type="button" data-apply-spreadsheet ${preview.ready ? "" : "disabled"}>Aplicar alterações válidas</button>
        <button class="mini-button" type="button" data-close-spreadsheet>Cancelar</button>
      </div>
    </section>
  `;
}

async function importBulkSpreadsheet(file) {
  if (!file) return;
  try {
    showToast("Validando a planilha antes de alterar anúncios.");
    const queued = await api("/api/spreadsheet/import", {
      method: "POST",
      body: JSON.stringify({ file: await fileAsBase64(file) }),
    });
    state.spreadsheetProgress = { progress: 15, message: "Validando a planilha em segundo plano." };
    renderSpreadsheetPreview();
    const result = await waitForAsyncOperation(queued, (message) => {
      state.spreadsheetProgress = { progress: 60, message: message || "Validando linhas da planilha." };
      renderSpreadsheetPreview();
    });
    state.spreadsheetProgress = null;
    state.spreadsheetPreview = result;
    renderSpreadsheetPreview();
  } catch (error) {
    state.spreadsheetProgress = null;
    showToast(error.message || "Não foi possível validar a planilha.", "error");
  }
}

async function applyBulkSpreadsheet(button) {
  const preview = state.spreadsheetPreview;
  if (!preview?.token) return;
  button.disabled = true;
  button.textContent = "Aplicando...";
  try {
    const queued = await api("/api/spreadsheet/apply", {
      method: "POST",
      body: JSON.stringify({ token: preview.token }),
    });
    state.spreadsheetProgress = { progress: 10, message: "Aplicando alterações em segundo plano." };
    renderSpreadsheetPreview();
    const result = await waitForAsyncOperation(queued, (message) => {
      state.spreadsheetProgress = { progress: 55, message: message || "Atualizando anúncios no Mercado Livre." };
      renderSpreadsheetPreview();
    });
    state.spreadsheetProgress = null;
    const failures = (result.results || []).filter((row) => row.status === "error");
    state.spreadsheetPreview = failures.length
      ? { ready: 0, invalid: failures.length, changes: [], errors: failures }
      : null;
    showToast(`${result.updated || 0} anúncio(s) atualizados${result.failed ? `; ${result.failed} falharam` : ""}.`, result.failed ? "error" : "success");
    await load();
    renderSpreadsheetPreview();
  } catch (error) {
    state.spreadsheetProgress = null;
    showToast(error.message || "Não foi possível aplicar a planilha.", "error");
    button.disabled = false;
    button.textContent = "Aplicar alterações válidas";
  }
}

var CLONE_BATCH_STATUSES = ["preview_ready", "review_required", "partial_error", "error"];

function renderClone() {
  const source = document.querySelector('select[name="source"]');
  const currentSource = source.value;
  const accounts = connectedAccounts();
  const options = accounts
    .map((account) => `<option value="${escapeAttr(account.id || account.seller_id)}">${escapeText(account.nickname)} · Seller ${escapeText(account.seller_id || "-")}</option>`)
    .join("");
  source.innerHTML = options;
  if ([...source.options].some((option) => option.value === currentSource)) source.value = currentSource;
  const validTargetIds = new Set(accounts.map((account) => String(account.id || account.seller_id)));
  state.cloneTargetIds = new Set([...state.cloneTargetIds].filter((id) => validTargetIds.has(String(id))));
  const targets = document.querySelector("#clone-targets");
  if (targets) {
    targets.innerHTML = accounts.map((account) => {
      const id = String(account.id || account.seller_id);
      const selected = state.cloneTargetIds.has(id), discovery = state.cloneStores[id];
      const stores = !selected ? '' : !discovery || discovery.loading ? '<p>Consultando lojas oficiais…</p>' : discovery.error ? `<p>${escapeText(discovery.error)}</p><button type="button" data-clone-stores-retry="${escapeAttr(id)}">Consultar novamente</button>` : discovery.stores.length ? `<small>Selecione as lojas oficiais de destino</small>${discovery.stores.map(store=>`<label><input type="checkbox" data-clone-store-account="${escapeAttr(id)}" value="${escapeAttr(store.value)}" ${(state.cloneStoreSelections[id] || []).includes(store.value) ? 'checked' : ''}><span>${escapeText(store.label)}</span></label>`).join('')}` : '<small>Nenhuma loja oficial identificada. A cópia seguirá a validação padrão da conta.</small>';
      return `<div class="clone-destination"><label><input type="checkbox" value="${escapeAttr(id)}" ${selected ? "checked" : ""} /><span><small>Conta Mercado Livre</small><strong>${escapeText(account.nickname)}</strong></span></label><div class="clone-store-choices">${stores}</div></div>`;
    }).join("");
  }
  const copyProduct = document.querySelector("#copy-product-filter");
  const copySku = document.querySelector("#copy-sku-filter");
  const copyCatalog = document.querySelector("#copy-catalog-filter");
  const copyPageSize = document.querySelector("#copy-page-size");
  if (copyProduct && copyProduct.value !== state.copySearch) copyProduct.value = state.copySearch;
  if (copySku && copySku.value !== state.copySku) copySku.value = state.copySku;
  if (copyCatalog && copyCatalog.value !== state.copyCatalog) copyCatalog.value = state.copyCatalog;
  if (copyPageSize && Number(copyPageSize.value) !== state.copyPageSize) copyPageSize.value = String(state.copyPageSize);
  renderCopyItems();

  const latestBatch = state.data.clone_jobs.find((job) => job.batch_id && CLONE_BATCH_STATUSES.includes(job.status))?.batch_id;
  const batchJobs = latestBatch ? state.data.clone_jobs.filter((job) => job.batch_id === latestBatch && CLONE_BATCH_STATUSES.includes(job.status)) : [];
  const needsAdjustments = batchJobs.some((job) => job.status === "review_required" || job.errors?.some((row) => row.pending_fields?.length));
  const batchAction = batchJobs.length > 1 || needsAdjustments
    ? `<div class="clone-batch-toolbar">${needsAdjustments ? `<small>Preencha os campos uma vez: o mesmo campo do mesmo anúncio é repetido nas outras combinações.</small>` : ""}<button class="mini-button success-button" type="button" data-execute-clone-batch="${latestBatch}">${needsAdjustments ? `Copiar todas com os ajustes (${batchJobs.length})` : `Copiar todas as combinações prontas (${batchJobs.length})`}</button></div>`
    : "";
  document.querySelector("#clone-jobs").innerHTML = batchAction + state.data.clone_jobs
    .map(
      (job) => `
        <article class="clone-job tone-${escapeAttr(cloneJobStatusTone(job.status))}" data-clone-job-card="${job.id}">
          <div>
            <div class="clone-job-head">
              <strong class="clone-job-route"><span>${escapeText(job.source)}</span><i aria-hidden="true">→</i><span>${escapeText(job.target)}</span></strong>
              <span class="badge ${cloneJobStatusTone(job.status)}">${cloneJobStatusLabel(job.status)}</span>
            </div>
            ${job.official_store_label ? `<p class="clone-job-store">Loja oficial: <strong>${escapeText(job.official_store_label)}</strong></p>` : ''}
            <div class="meta-row"><span>${job.items} anúncio(s)</span><span>${escapeText(job.variant_label || "Mesmo tipo")}</span><span>${(job.item_ids || []).join(", ")}</span></div>
            <p class="clone-job-note">${cloneJobNoteHtml(job.note)}</p>
            ${job.created_details?.length ? cloneCreatedHtml(job.created_details) : ""}
            ${job.errors?.length ? cloneErrorsHtml(job.errors, job.validation_version) : ""}
            ${["preview_ready", "review_required", "partial_error", "error", "confirmation_pending"].includes(job.status) ? `<div class="clone-job-actions"><button class="mini-button" data-execute-clone="${job.id}">${job.status === "confirmation_pending" ? "Conferir publicação" : !job.validation_version ? "Revalidar e copiar" : job.status === "review_required" ? "Copiar com ajustes" : "Copiar agora"}</button></div>` : ""}
          </div>
        </article>
      `
    )
    .join("");
}

function renderAssistedPublisher() {
  const form = document.querySelector("#product-publish-form");
  const empty = document.querySelector("#product-draft-empty");
  if (form) form.hidden = !state.productDraft;
  if (empty) empty.hidden = Boolean(state.productDraft) || state.productImportLoading;
  document.querySelectorAll("[data-publisher-step]").forEach((step) => {
    step.classList.toggle("active", Number(step.dataset.publisherStep) <= (state.productDraft ? 2 : 1));
  });
}

function publisherAttributeInput(attribute) {
  const identifierChoice = ["GTIN", "EAN", "UPC", "EMPTY_GTIN_REASON"].includes(String(attribute.id || "").toUpperCase());
  const required = attribute.required && !identifierChoice ? "required" : "";
  if (String(attribute.id || "").toUpperCase() === "BRAND") {
    const listId = "publisher-brand-suggestions";
    return `<input data-publisher-attribute="${escapeAttr(attribute.id)}" value="${escapeAttr(attribute.value || "")}" list="${listId}" ${required} />
      <datalist id="${listId}">${(attribute.options || []).map((option) => `<option value="${escapeAttr(option.name || "")}"></option>`).join("")}</datalist>`;
  }
  if (attribute.options?.length) {
    const matched = attribute.options.find((option) => String(option.name).toLowerCase() === String(attribute.value || "").toLowerCase());
    return `<select data-publisher-attribute="${escapeAttr(attribute.id)}" ${required}>
      <option value="">Selecione</option>
      ${attribute.options.map((option) => `<option value="${escapeAttr(option.id || option.name)}" data-value-name="${escapeAttr(option.name)}" ${matched && String(matched.id || matched.name) === String(option.id || option.name) ? "selected" : ""}>${escapeText(option.name)}</option>`).join("")}
    </select>`;
  }
  return `<input data-publisher-attribute="${escapeAttr(attribute.id)}" value="${escapeAttr(attribute.value || "")}" ${required} />`;
}

function renderPublisherAttributes(attributes) {
  const root = document.querySelector("#publisher-attributes");
  if (!root) return;
  const rows = [...(attributes || [])].sort((a, b) => Number(b.required) - Number(a.required));
  root.innerHTML = rows.map((attribute) => {
    const identifierChoice = ["GTIN", "EAN", "UPC", "EMPTY_GTIN_REASON"].includes(String(attribute.id || "").toUpperCase());
    return `
    <label data-publisher-attribute-label="${escapeAttr(attribute.id)}" class="${attribute.required && !identifierChoice ? "required" : ""} ${identifierChoice ? "identifier-choice" : ""}">${escapeText(attribute.name || attribute.id)}${attribute.required ? (identifierChoice ? " * (alternativo)" : " *") : ""}
      ${publisherAttributeInput(attribute)}
      <small>${escapeText(attribute.id)}${attribute.required ? (identifierChoice ? " · informe este campo ou a alternativa" : " · obrigatório") : ""}</small>
    </label>`;
  }).join("") || `<div class="notice">A categoria não retornou campos adicionais para preenchimento.</div>`;
  updatePublisherIdentifierRequirements();
}

function updatePublisherIdentifierRequirements() {
  const root = document.querySelector("#publisher-attributes");
  if (!root) return;
  const gtin = root.querySelector('[data-publisher-attribute="GTIN"], [data-publisher-attribute="EAN"], [data-publisher-attribute="UPC"]');
  const reason = root.querySelector('[data-publisher-attribute="EMPTY_GTIN_REASON"]');
  if (!gtin || !reason) return;
  const mainGtin = document.querySelector('#product-publish-form [name="gtin"]');
  if (!gtin.value && mainGtin?.value) gtin.value = mainGtin.value.trim();
  if (gtin.value && mainGtin && mainGtin.value !== gtin.value) mainGtin.value = gtin.value.trim();
  const gtinFilled = Boolean(String(gtin.value || mainGtin?.value || "").trim());
  const reasonFilled = Boolean(String(reason.value || "").trim());
  gtin.disabled = reasonFilled;
  reason.disabled = gtinFilled;
  gtin.required = false;
  reason.required = false;
  gtin.setCustomValidity(!gtinFilled && !reasonFilled ? "Informe o GTIN ou selecione o motivo para não informá-lo." : "");
  const gtinLabel = gtin.closest("label");
  const reasonLabel = reason.closest("label");
  gtinLabel?.classList.toggle("required", gtinFilled);
  reasonLabel?.classList.toggle("required", reasonFilled);
  gtinLabel?.classList.toggle("choice-required", !gtinFilled && !reasonFilled);
  reasonLabel?.classList.toggle("choice-required", !gtinFilled && !reasonFilled);
}

function renderPublisherPictures() {
  const root = document.querySelector("#publisher-pictures");
  if (!root) return;
  if (!state.productPictureRows) state.productPictureRows = [...(state.productDraft?.pictures || []).map(url=>({source:url,preview:url})), ...(state.productUploadedPictures || [])].map(p=>({...p,selected:true}));
  const rows = state.productPictureRows;
  root.innerHTML = rows.map((picture, index) => `
    <label class="publisher-picture" draggable="true" data-picture-index="${index}">
      <input type="checkbox" ${picture.id ? "data-publisher-uploaded-picture" : "data-publisher-picture"}
        value="${escapeAttr(picture.id || picture.source)}" ${picture.selected ? "checked" : ""} />
      <span>${index + 1}</span>
      <img src="${escapeAttr(picture.preview || picture.source || "")}" alt="Foto ${index + 1}" loading="lazy" />
    </label>
  `).join("") || `<div class="notice danger-notice">Nenhuma foto foi identificada. Importe fotos do computador.</div>`;
  root.querySelectorAll(".publisher-picture img").forEach((image) => {
    image.addEventListener("error", () => {
      // Ignore images from a previous render: they are no longer on screen
      // and their index may point at a different photo now.
      const card = image.closest(".publisher-picture");
      if (!card?.isConnected || !root.contains(card)) return;
      const input = card.querySelector("input");
      const value = input?.value || "";
      const broken = (state.productPictureRows || []).findIndex((p) => (p.id || p.source) === value);
      // An unloadable preview is only dropped when other photos remain;
      // the last photo stays so the user can still decide what to do.
      if (broken < 0 || state.productPictureRows.length <= 1) return;
      if (input?.hasAttribute("data-publisher-picture") && state.productDraft) {
        state.productDraft.pictures = (state.productDraft.pictures || []).filter((url) => url !== value);
      }
      state.productPictureRows.splice(broken, 1);
      renderPublisherPictures();
    }, { once: true });
  });
  const status = document.querySelector("#publisher-picture-upload-status");
  if (status) status.textContent = `${rows.filter(p=>p.selected).length} fotos selecionadas de ${rows.length} · arraste para ordenar (primeira = capa)`;
  root.onchange = event => {
    const card=event.target.closest('[data-picture-index]');if(!card)return;
    rows[Number(card.dataset.pictureIndex)].selected=event.target.checked;
    renderPublisherPictures();
  };
  root.ondragstart = event => {const card=event.target.closest('[data-picture-index]');if(card)event.dataTransfer.setData('text/plain',card.dataset.pictureIndex);};
  root.ondragover = event => event.preventDefault();
  root.ondrop = event => {
    event.preventDefault();const card=event.target.closest('[data-picture-index]');
    const raw=event.dataTransfer.getData('text/plain'), from=Number(raw), to=Number(card?.dataset.pictureIndex);
    if(!card || raw==='' || !Number.isInteger(from) || from<0 || from>=rows.length)return;
    rows.splice(to,0,rows.splice(from,1)[0]);renderPublisherPictures();
  };
}

function updatePublisherStoreRequirements() {
  document.querySelectorAll(".publisher-account-row").forEach((row) => {
    const checked = Boolean(row.querySelector("[data-publisher-account]")?.checked);
    const store = row.querySelector("[data-publisher-official-store]");
    if (store) store.required = checked;
  });
}

function updatePublisherPublicationModes() {
  const form = document.querySelector("#product-publish-form");
  if (!form) return;
  const catalogMode = form.elements.publication_catalog;
  const catalogProduct = form.elements.catalog_product_id;
  if (!catalogMode || !catalogProduct) return;
  const available = Boolean(String(catalogProduct.value || "").trim());
  catalogMode.disabled = !available;
  if (!available) catalogMode.checked = false;
  catalogMode.closest("label")?.classList.toggle("disabled", !available);
}

document.querySelector("#publisher-attributes")?.addEventListener("input", updatePublisherIdentifierRequirements);
document.querySelector("#publisher-attributes")?.addEventListener("change", updatePublisherIdentifierRequirements);
document.querySelector('#product-publish-form [name="gtin"]')?.addEventListener("input", (event) => {
  if (String(event.currentTarget.value || "").trim()) {
    const reason = document.querySelector('#publisher-attributes [data-publisher-attribute="EMPTY_GTIN_REASON"]');
    if (reason) reason.value = "";
  }
  updatePublisherIdentifierRequirements();
});

function applyAssistedProduct(product) {
  state.productDraft = product;
  state.productPictureRows = null;
  state.productPublicationId = window.crypto?.randomUUID?.() || `publish-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  state.productUploadedPictures = [];
  const form = document.querySelector("#product-publish-form");
  if (!form) return;
  form.hidden = false;
  document.querySelector("#product-draft-empty").hidden = true;
  form.elements.title.value = product.title || "";
  form.elements.brand.value = product.brand || "";
  form.elements.model.value = product.model || "";
  form.elements.mpn.value = product.mpn || "";
  form.elements.gtin.value = product.gtin || "";
  form.elements.description.value = product.description || "";
  form.elements.stock.value = 1;
  form.elements.manufacturing_time.value = 0;
  const packageMeasures = product.package_measurements || {};
  form.elements.package_weight.value = packageMeasures.package_weight || "";
  form.elements.package_height.value = packageMeasures.package_height || "";
  form.elements.package_width.value = packageMeasures.package_width || "";
  form.elements.package_length.value = packageMeasures.package_length || "";
  const sourcePrice = String(product.source_currency || "").toUpperCase() === "BRL" ? Number(product.source_price || 0) : 0;
  form.elements.classic_price.value = sourcePrice || "";
  form.elements.premium_price.value = sourcePrice || "";
  document.querySelector("#publisher-source-title").textContent = product.source_title || product.title || "Produto importado";
  const sourceLink = document.querySelector("#publisher-source-link");
  sourceLink.href = product.source_url || "#";
  const sourceThumb = document.querySelector("#publisher-source-thumb");
  sourceThumb.src = product.pictures?.[0] || "";
  sourceThumb.hidden = !product.pictures?.[0];
  sourceThumb.onerror = () => { sourceThumb.hidden = true; };
  document.querySelector("#publisher-source-badge").textContent = product.import_method === "saved_page" ? "Importado da página salva" : product.translated ? "Traduzido e adaptado" : "Dados importados";
  const categories = product.category_suggestions || [];
  form.elements.category_id.innerHTML = categories.length
    ? categories.map((row, index) => `<option value="${escapeAttr(row.category_id)}" data-domain-id="${escapeAttr(row.domain_id || "")}" ${row.category_id === product.category_id || (!product.category_id && index === 0) ? "selected" : ""}>${escapeText(row.category_name || row.category_id)} · ${escapeText(row.category_id)}</option>`).join("")
    : `<option value="${escapeAttr(product.category_id || "")}">${escapeText(product.category_id || "Categoria não identificada")}</option>`;
  const catalog = form.elements.catalog_product_id;
  catalog.innerHTML = `<option value="">Anúncio tradicional / sem vínculo automático</option>${(product.catalog_candidates || []).map((row) => `<option value="${escapeAttr(row.id)}" ${row.id === product.catalog_product_id ? "selected" : ""}>${escapeText(row.name)} · ${escapeText(row.id)}${row.listing_strategy ? ` · ${escapeText(row.listing_strategy)}` : ""}</option>`).join("")}`;
  form.elements.publication_traditional.checked = true;
  form.elements.publication_catalog.checked = false;
  updatePublisherPublicationModes();
  renderPublisherPictures();
  renderPublisherAttributes(product.attributes || []);
  const accounts = product.accounts?.length ? product.accounts : connectedAccounts();
  document.querySelector("#publisher-accounts").innerHTML = accounts.map((account, index) => {
    const accountId = String(account.id || account.seller_id || "");
    const stores = account.official_store_options || [];
    return `<article class="publisher-account-row">
      <label><input type="checkbox" data-publisher-account value="${escapeAttr(accountId)}" ${index === 0 ? "checked" : ""} /><span><strong>${escapeText(account.nickname)}</strong><small>Seller ${escapeText(account.seller_id || "-")}</small></span></label>
      ${stores.length ? `<label class="publisher-account-store"><span>Loja Oficial</span><select data-publisher-official-store="${escapeAttr(accountId)}" aria-label="Loja Oficial de ${escapeAttr(account.nickname)}">
        <option value="">Selecione a Loja Oficial</option>
        ${stores.map((store) => `<option value="${escapeAttr(store.value)}" ${String(store.value) === String(account.official_store_id || "") ? "selected" : ""}>${escapeText(store.label)}</option>`).join("")}
      </select></label>` : ""}
    </article>`;
  }).join("") || `<div class="notice danger-notice">Nenhuma conta oficial conectada.</div>`;
  updatePublisherStoreRequirements();
  document.querySelector("#publisher-results").innerHTML = "";
  document.querySelector("#publisher-validation").hidden = true;
  updatePublisherTitleCounter();
  renderAssistedPublisher();
  loadPublisherCatalogPackage();
}

document.querySelector("#publisher-accounts")?.addEventListener("change", updatePublisherStoreRequirements);
document.querySelector('#product-publish-form [name="catalog_product_id"]')?.addEventListener("change", updatePublisherPublicationModes);
document.querySelector('#product-publish-form [name="catalog_product_id"]')?.addEventListener("change", loadPublisherCatalogPackage);
document.addEventListener("click", (event) => {
  if (event.target.closest("[data-publisher-package-retry]")) loadPublisherCatalogPackage();
});

const PACKAGE_FIELDS = [["package_height", "cm"], ["package_width", "cm"], ["package_length", "cm"], ["package_weight", "g"]];

function packageText(values) {
  const size = ["package_height", "package_width", "package_length"].map((field) => values[field] ?? "?").join(" x ");
  const weight = values.package_weight ? `${(values.package_weight / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 3 })} kg` : "peso ?";
  return `${size} cm (altura x largura x comprimento) e ${weight}`;
}

// Measures Mercado Livre already has for the selected catalog product. When
// found, they fill the empty or smaller package fields (the catalog rejects
// smaller ones) and stay visible so the user knows where they came from.
async function loadPublisherCatalogPackage() {
  const form = document.querySelector("#product-publish-form");
  const box = document.querySelector("#publisher-ml-package");
  const catalogProductId = form?.elements.catalog_product_id?.value || "";
  if (!box) return;
  const token = (state.publisherPackageToken = (state.publisherPackageToken || 0) + 1);
  if (!catalogProductId) { box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false;
  box.className = "publisher-ml-package span-2";
  box.innerHTML = `<small>Consultando as medidas que o Mercado Livre tem para ${escapeText(catalogProductId)}…</small>`;
  try {
    const publication = collectAssistedPublication();
    const queued = await api("/api/products/catalog-package", {
      method: "POST", manualProgress: false,
      body: JSON.stringify({
        catalog_product_id: catalogProductId,
        account_ids: publication.account_ids,
        official_store_ids: publication.official_store_ids,
        // Used only for an official validation (nothing is created) when the
        // product sheet and other offers do not carry the measures.
        draft: { ...publication.draft, price: publication.variants[0]?.price || "" },
      }),
    });
    const result = await waitForAsyncOperation(queued, (message) => {
      if (token === state.publisherPackageToken && message) box.innerHTML = `<small>${escapeText(message)}</small>`;
    });
    if (token !== state.publisherPackageToken) return;
    const values = result.values || {};
    if (!Object.keys(values).length) {
      box.className = "publisher-ml-package span-2 muted";
      box.innerHTML = `<small>O Mercado Livre não tem medidas próprias para este produto (nem na ficha, nem nas ofertas, nem na validação oficial). Informe as medidas reais da embalagem.</small>
        <button type="button" class="ghost mini-button" data-publisher-package-retry>Consultar novamente</button>`;
      return;
    }
    const raised = [];
    PACKAGE_FIELDS.forEach(([field]) => {
      const input = form.elements[field];
      const value = Number(values[field]);
      if (!input || !Number.isFinite(value) || value <= 0) return;
      const current = Number(input.value || 0);
      if (!current || current < value) { input.value = String(value); raised.push(field); }
    });
    box.className = "publisher-ml-package span-2 success";
    box.innerHTML = `<strong>Medidas do Mercado Livre para este produto: ${escapeText(packageText(values))}</strong>
      <small>Fonte: ${escapeText(result.source || "Mercado Livre")}.${result.complete ? "" : " Algumas medidas não foram informadas; complete as que faltam."}
      ${raised.length ? " Os campos abaixo foram preenchidos com elas." : " As medidas informadas já são iguais ou maiores."}</small>`;
  } catch (error) {
    if (token !== state.publisherPackageToken) return;
    box.className = "publisher-ml-package span-2 muted";
    box.innerHTML = `<small>Não foi possível consultar as medidas do Mercado Livre agora: ${escapeText(error.message || "erro")}.</small>
      <button type="button" class="ghost mini-button" data-publisher-package-retry>Consultar novamente</button>`;
  }
}

function updatePublisherTitleCounter() {
  const input = document.querySelector('#product-publish-form [name="title"]');
  const counter = document.querySelector("#publisher-title-counter");
  if (!input || !counter) return;
  counter.textContent = `${input.value.length}/60`;
  counter.classList.toggle("limit", input.value.length >= 55);
}

function collectAssistedPublication() {
  const form = document.querySelector("#product-publish-form");
  const values = new FormData(form);
  const categoryOption = form.elements.category_id.selectedOptions[0];
  const attributes = [...form.querySelectorAll("[data-publisher-attribute]")].map((input) => {
    if (input.tagName === "SELECT") {
      const option = input.selectedOptions[0];
      return { id: input.dataset.publisherAttribute, value_id: input.value, value: option?.dataset.valueName || option?.textContent || "" };
    }
    return { id: input.dataset.publisherAttribute, value: input.value.trim() };
  }).filter((row) => row.value || row.value_id);
  // The photo list in state is the source of truth (it keeps order and
  // selection across re-renders). The checkboxes only mirror it; if the two
  // ever disagree, fall back to what is checked on screen instead of
  // sending an empty list.
  let selectedPictures = (state.productPictureRows || []).filter((p) => p.selected && (p.id || p.source));
  if (!selectedPictures.length) {
    selectedPictures = [...form.querySelectorAll("[data-publisher-picture]:checked, [data-publisher-uploaded-picture]:checked")]
      .map((input) => input.hasAttribute("data-publisher-uploaded-picture") ? { id: input.value } : { source: input.value });
  }
  const variants = [];
  if (values.get("variant_classic")) variants.push({ listing_type_id: "gold_special", price: values.get("classic_price") });
  if (values.get("variant_premium")) variants.push({ listing_type_id: "gold_pro", price: values.get("premium_price") });
  const publicationModes = [];
  if (values.get("publication_traditional")) publicationModes.push("traditional");
  if (values.get("publication_catalog")) publicationModes.push("catalog");
  return {
    account_ids: [...form.querySelectorAll("[data-publisher-account]:checked")].map((input) => input.value),
    official_store_ids: Object.fromEntries(
      [...form.querySelectorAll("[data-publisher-official-store]")]
        .filter((input) => String(input.value || "").trim())
        .map((input) => [input.dataset.publisherOfficialStore, input.value])
    ),
    variants,
    publication_modes: publicationModes,
    publication_id: state.productPublicationId || (state.productPublicationId = window.crypto?.randomUUID?.() || `publish-${Date.now()}-${Math.random().toString(16).slice(2)}`),
    draft: {
      source_url: state.productDraft?.source_url || "",
      title: values.get("title"), brand: values.get("brand"), model: values.get("model"), mpn: values.get("mpn"), gtin: values.get("gtin"),
      description: values.get("description"), category_id: values.get("category_id"), domain_id: categoryOption?.dataset.domainId || "",
      catalog_product_id: values.get("catalog_product_id"),
      sku: values.get("sku"), stock: values.get("stock"), manufacturing_time: values.get("manufacturing_time"), condition: values.get("condition"),
      package_weight: values.get("package_weight"), package_height: values.get("package_height"),
      package_width: values.get("package_width"), package_length: values.get("package_length"),
      pictures: selectedPictures.filter((p) => !p.id).map((p) => p.source),
      uploaded_picture_ids: selectedPictures.filter((p) => p.id).map((p) => p.id),
      ordered_pictures: selectedPictures.map((p) => p.id ? { id: p.id } : { source: p.source }),
      attributes,
    },
  };
}

function publisherPendingGuidance(row) {
  const ids = new Set((row?.pending_fields || []).map((field) => String(field.id || "").toLowerCase()));
  if (ids.has("official_store_id")) return "Selecione a Loja Oficial na conta acima e publique novamente.";
  if ([...ids].some((id) => id.includes("seller_package") || id.includes("package_"))) {
    return "Confira peso e medidas da embalagem e publique novamente.";
  }
  return "Revise os campos indicados e publique novamente.";
}

function renderPublisherResults(result) {
  const root = document.querySelector("#publisher-results");
  if (!root) return;
  applyPublisherPendingFields(result?.results || []);
  root.innerHTML = `<div class="publisher-result-summary"><strong>${Number(result.created || 0)} anúncio(s) criado(s)</strong><span>${Number(result.reused || 0)} já existente(s) · ${Number(result.pending || 0)} aguardando confirmação · ${Number(result.failed || 0)} falha(s)</span></div>
    <div class="publisher-result-grid">${(result.results || []).map((row) => row.status === "created" ? `
      <a href="${escapeAttr(row.permalink || "#")}" target="_blank" rel="noreferrer"><small>${escapeText(row.account)} · ${row.listing_type_id === "gold_pro" ? "Premium" : "Clássico"} · ${row.publication_mode === "catalog" ? "Catálogo" : "Tradicional"}</small><strong>${escapeText(row.item_id || "Criado")}</strong><span>${escapeText(row.title || "")}</span>${row.catalog_link_status ? `<em>${row.catalog_link_status === "linked" ? `Vinculado ao tradicional ${escapeText(row.traditional_item_id)}` : "Vínculo aguardando confirmação"}</em>` : ""}${row.warning ? `<span class="publisher-result-warning">${escapeText(row.warning)}</span>` : ""}${row.reused ? "<small>Anúncio existente reutilizado</small>" : ""}</a>
    ` : `<article class="${row.status === "pending" || row.pending_fields?.length ? "review" : "error"}"><small>${escapeText(row.account)} · ${row.listing_type_id === "gold_pro" ? "Premium" : "Clássico"} · ${row.publication_mode === "catalog" ? "Catálogo" : "Tradicional"}</small><strong>${row.status === "pending" ? "Aguardando confirmação" : row.pending_fields?.length ? "Ajuste necessário" : "Não publicado"}</strong><span>${escapeText(row.error || "Erro não identificado")}</span>${row.pending_fields?.length ? `<em>${escapeText(publisherPendingGuidance(row))}</em>` : ""}</article>`).join("")}</div>`;
}

function applyPublisherPendingFields(rows) {
  const applied = new Set();
  for (const row of rows || []) {
    const accountId = String(row.account_id || "");
    if (!accountId || applied.has(accountId)) continue;
    const field = (row.pending_fields || []).find((item) => item.id === "official_store_id");
    if (!field) continue;
    const accountInput = [...document.querySelectorAll("[data-publisher-account]")]
      .find((input) => String(input.value) === accountId);
    const accountRow = accountInput?.closest(".publisher-account-row");
    if (!accountRow) continue;
    const currentStore = accountRow.querySelector("[data-publisher-official-store]");
    const currentStoreWrapper = currentStore?.closest(".publisher-account-store, .publisher-store-required");
    if (currentStoreWrapper) currentStoreWrapper.remove();
    else currentStore?.remove();
    const wrapper = document.createElement("label");
    wrapper.className = "publisher-store-required";
    const options = Array.isArray(field.options) ? field.options : [];
    wrapper.innerHTML = options.length
      ? `<span>${escapeText(field.label || "Loja Oficial")}</span><select data-publisher-official-store="${escapeAttr(accountId)}" required><option value="">Selecione a loja</option>${options.map((option) => `<option value="${escapeAttr(option.value)}">${escapeText(option.label || option.value)}</option>`).join("")}</select><small>${escapeText(field.message || "Escolha a Loja Oficial desta conta.")}</small>`
      : `<span>${escapeText(field.label || "ID da Loja Oficial")}</span><input type="number" min="1" step="1" data-publisher-official-store="${escapeAttr(accountId)}" placeholder="Informe o ID da Loja Oficial" required /><small>${escapeText(field.message || "Informe o ID da Loja Oficial desta conta.")}</small>`;
    accountRow.appendChild(wrapper);
    accountInput.checked = true;
    applied.add(accountId);
  }
  updatePublisherStoreRequirements();
}

function cloneCreatedHtml(items) {
  return `
    <div class="clone-created-grid">
      ${items.map((item) => `
        <a class="copy-chip clone-created-chip" href="${item.permalink || "#"}" target="_blank" rel="noreferrer">
          <small>Anúncio criado · ${escapeText(statusLabel(item.status || "-"))}</small>
          <strong>${escapeText(item.item_id || "-")}</strong>
          <span>${escapeText(item.sku || "")}</span>
          ${item.verification_warning ? `<em>${escapeText(item.verification_warning)}</em>` : ""}
        </a>
      `).join("")}
    </div>
  `;
}

function cloneJobNoteHtml(note) {
  const value = String(note || "");
  const codePattern = /\bMLB\d+\b/g;
  let cursor = 0;
  let html = "";
  for (const match of value.matchAll(codePattern)) {
    html += escapeText(value.slice(cursor, match.index));
    html += `<button class="inline-created-code" type="button" data-copy="${escapeAttr(match[0])}" title="Copiar código ${escapeAttr(match[0])}">${escapeText(match[0])}${copyIcon()}</button>`;
    cursor = Number(match.index) + match[0].length;
  }
  return html + escapeText(value.slice(cursor));
}

function cloneJobStatusLabel(status) {
  return ({
    copied: "Copiado",
    confirmation_pending: "Aguardando confirmação",
    preview_ready: "Pronto para copiar",
    review_required: "Revisão necessária",
    partial_error: "Concluído parcialmente",
    error: "Erro",
  })[status] || status || "Pendente";
}

function cloneJobStatusTone(status) {
  if (status === "copied") return "winning";
  if (status === "confirmation_pending" || status === "review_required" || status === "preview_ready") return "sharing";
  return "losing";
}

function clonePendingInputHtml(row, field) {
  const rejected = field.rejected_value ? ` data-clone-rejected="${escapeAttr(field.default_value || "")}"` : "";
  const alternative = field.alternative_to ? ` data-clone-alternative-to="${escapeAttr(field.alternative_to)}"` : "";
  const common = `data-clone-answer-item="${escapeAttr(row.item_id)}" data-clone-answer-field="${escapeAttr(field.id)}"${rejected}${alternative}`;
  const defaultValue = field.default_value || "";
  if (field.options?.length) {
    return `
      <select ${common}>
        <option value="">Selecione uma opção</option>
        ${field.options.map((option) => {
          const value = typeof option === "object" ? option.value : option;
          const label = typeof option === "object" ? option.label : option;
          return `<option value="${escapeAttr(value)}" ${String(value) === String(defaultValue) ? "selected" : ""}>${escapeText(label)}</option>`;
        }).join("")}
      </select>
    `;
  }
  const input = `
    <input
      ${common}
      type="text"
      ${field.kind === "number" ? 'inputmode="decimal"' : ""}
      ${field.max_length ? `maxlength="${escapeAttr(field.max_length)}"` : ""}
      value="${escapeAttr(defaultValue)}"
      placeholder="${escapeAttr(field.message || "Informe o valor exigido pelo Mercado Livre")}" 
    />
  `;
  if (!field.units?.length) return input;
  return `
    <span class="clone-value-with-unit">
      ${input}
      ${field.units.length === 1
        ? `<span class="clone-fixed-unit" data-clone-answer-unit="${escapeAttr(field.units[0])}">${escapeText(field.units[0])}</span>`
        : `<select data-clone-answer-unit>${field.units.map((unit) => `<option value="${escapeAttr(unit)}">${escapeText(unit)}</option>`).join("")}</select>`}
    </span>
  `;
}

function kitPendingInputHtml(field) {
  const common = `data-kit-answer-field="${escapeAttr(field.id)}"`;
  const defaultValue = field.default_value || "";
  if (field.options?.length) {
    return `
      <select ${common}>
        <option value="">Selecione uma opção</option>
        ${field.options.map((option) => {
          const value = typeof option === "object" ? option.value : option;
          const label = typeof option === "object" ? option.label : option;
          return `<option value="${escapeAttr(value)}" ${String(value) === String(defaultValue) ? "selected" : ""}>${escapeText(label)}</option>`;
        }).join("")}
      </select>
    `;
  }
  const input = `
    <input ${common} type="text" ${field.kind === "number" ? 'inputmode="decimal"' : ""}
      ${field.max_length ? `maxlength="${escapeAttr(field.max_length)}"` : ""}
      value="${escapeAttr(defaultValue)}"
      placeholder="${escapeAttr(field.message || "Informe o valor exigido pelo Mercado Livre")}" />
  `;
  if (!field.units?.length) return input;
  return `
    <span class="clone-value-with-unit">
      ${input}
      ${field.units.length === 1
        ? `<span class="clone-fixed-unit" data-kit-answer-unit="${escapeAttr(field.units[0])}">${escapeText(field.units[0])}</span>`
        : `<select data-kit-answer-unit>${field.units.map((unit) => `<option value="${escapeAttr(unit)}">${escapeText(unit)}</option>`).join("")}</select>`}
    </span>
  `;
}

function renderKitPendingFields() {
  const root = document.querySelector("#kit-required-fields");
  if (!root) return;
  const fields = state.kitPendingFields || [];
  root.hidden = !fields.length;
  root.innerHTML = fields.length ? `
    <div class="kit-required-heading">
      <strong>Informações exigidas pelo Mercado Livre</strong>
      <small>Preencha os campos abaixo e publique novamente. Os demais dados do kit foram preservados.</small>
    </div>
    <div class="clone-pending-grid">
      ${fields.map((field) => `
        <label>
          ${escapeText(field.label || field.id)}
          ${kitPendingInputHtml(field)}
          ${field.message ? `<small>${escapeText(field.message)}</small>` : ""}
        </label>
      `).join("")}
    </div>
  ` : "";
}

function collectKitAnswers() {
  const answers = {};
  document.querySelectorAll("#kit-required-fields [data-kit-answer-field]").forEach((input) => {
    let value = String(input.value || "").trim();
    const unit = input.closest("label")?.querySelector("[data-kit-answer-unit]")?.value
      || input.closest("label")?.querySelector("[data-kit-answer-unit]")?.dataset.kitAnswerUnit
      || "";
    if (value && unit && !value.toLowerCase().endsWith(String(unit).toLowerCase())) value = `${value} ${unit}`;
    if (value) answers[input.dataset.kitAnswerField] = value;
  });
  return answers;
}

function cloneErrorsHtml(errors, validationVersion = 0) {
  if (!validationVersion && errors.some((row) => row.pending_fields?.length)) {
    return `
      <div class="notice warning-notice">
        <strong>Preview antigo</strong>
        <p>Os campos abaixo foram gerados por regras anteriores. Clique em <b>Revalidar e copiar</b> para buscar novamente todas as informações do anúncio original.</p>
      </div>
    `;
  }
  return `
    <div class="notice ${errors.every(row => row.publication_pending) ? "warning-notice" : "danger-notice"}">
      ${errors.map((row) => `
        <div class="clone-error-block">
          <strong>${escapeText(row.item_id)}</strong>
          <p>${escapeText(row.error)}</p>
          ${row.ml_reason ? `<p class="clone-ml-reason"><small>Motivo informado pelo Mercado Livre: ${escapeText(row.ml_reason)}</small></p>` : ""}
          ${row.pending_fields?.length ? `
            <div class="clone-pending-grid">
              ${row.pending_fields.map((field) => `
                <label>
                  ${escapeText(field.label || field.id)}
                  ${clonePendingInputHtml(row, field)}
                  ${field.message ? `<small>${escapeText(field.message)}</small>` : ""}
                </label>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `).join("")}
    </div>
  `;
}

function renderKits() {
  const accounts = connectedAccounts();
  const source = document.querySelector("#kit-source-account");
  const target = document.querySelector("#kit-target-account");
  if (!source || !target) return;
  const options = accounts.map((account) => {
    const id = String(account.id || account.seller_id);
    return `<option value="${escapeAttr(id)}">${escapeText(account.nickname)} · Seller ${escapeText(account.seller_id || "-")}</option>`;
  }).join("");
  source.innerHTML = options;
  target.innerHTML = `<option value="">Selecione a conta de publicação</option>${options}`;
  if (!state.kitSource && accounts[0]) state.kitSource = String(accounts[0].id || accounts[0].seller_id);
  source.value = state.kitSource;
  target.value = state.kitTarget;
  const sourceAccount = accounts.find((account) => String(account.id || account.seller_id) === state.kitSource);
  const term = state.kitSearch.trim().toLowerCase();
  const selectedIds = new Set(state.kitComponents.map((row) => row.item_id));
  const products = (state.data.catalog || []).filter((item) => {
    const accountMatches = item.account_id === state.kitSource || item.account === sourceAccount?.nickname;
    const haystack = `${item.title || ""} ${item.sku || ""} ${item.id || ""}`.toLowerCase();
    return accountMatches && (!term || haystack.includes(term));
  }).slice(0, 100);
  document.querySelector("#kit-products").innerHTML = products.length ? products.map((item) => `
    <article class="kit-product ${selectedIds.has(item.id) ? "selected" : ""}">
      ${item.thumbnail ? `<img src="${escapeAttr(item.thumbnail)}" alt="" loading="lazy" />` : `<span class="copy-thumb copy-thumb-empty"></span>`}
      <div>
        <strong>${escapeText(item.title)}</strong>
        <small>SKU ${escapeText(item.sku || "-")} · ${money.format(item.price || 0)} · estoque ${Number(item.stock || 0)}</small>
        <small>Loja oficial: ${escapeText(adsOfficialStore(item).label)}</small>
        <span class="kit-mode-badge ${isCatalogListing(item) ? "catalog" : "traditional"}">${isCatalogListing(item) ? "Catálogo" : "Tradicional"}</span>
      </div>
      <button class="icon-button" type="button" data-kit-add="${escapeAttr(item.id)}" title="${selectedIds.has(item.id) ? "Já selecionado" : "Adicionar ao kit"}" ${selectedIds.has(item.id) ? "disabled" : ""}>+</button>
    </article>
  `).join("") : `<div class="notice">Nenhum anúncio encontrado nessa conta.</div>`;
  document.querySelector("#kit-components").innerHTML = state.kitComponents.length ? state.kitComponents.map((row, index) => {
    const item = state.data.catalog.find((candidate) => candidate.id === row.item_id) || {};
    return `<article class="kit-component">
      <span class="kit-order">${index + 1}</span>
      ${item.thumbnail ? `<img src="${escapeAttr(item.thumbnail)}" alt="" />` : `<span class="copy-thumb copy-thumb-empty"></span>`}
      <div><strong>${escapeText(item.title || row.item_id)}</strong><small>SKU ${escapeText(item.sku || "-")}</small><small>Loja oficial: ${escapeText(adsOfficialStore(item).label)}</small></div>
      <label>Qtd. <input type="number" min="1" max="999" value="${row.quantity}" data-kit-quantity="${escapeAttr(row.item_id)}" /></label>
      <button class="icon-button danger-button" type="button" data-kit-remove="${escapeAttr(row.item_id)}" title="Remover">×</button>
    </article>`;
  }).join("") : `<div class="notice">Adicione um ou mais produtos. A ordem escolhida define a composição do SKU.</div>`;
  renderKitPictures();
}

function renderKitPictures() {
  const list = document.querySelector("#kit-pictures");
  const status = document.querySelector("#kit-picture-status");
  if (!list || !status) return;
  const excess = Math.max(0, state.kitPictures.length - 12);
  status.textContent = excess
    ? `${state.kitPictures.length} fotos · exclua ${excess} para respeitar o máximo de 12`
    : `${state.kitPictures.length} de 12 fotos`;
  status.classList.toggle("error-text", excess > 0);
  list.innerHTML = state.kitPictures.map((picture, index) => `
    <article class="kit-picture" draggable="true" data-kit-picture-index="${index}">
      <span>${index + 1}</span>
      <img src="${escapeAttr(picture.source || picture.preview || "")}" alt="Foto ${index + 1}" />
      <div>
        <button class="icon-button" type="button" data-kit-picture-left="${index}" title="Mover para a esquerda" ${index === 0 ? "disabled" : ""}>←</button>
        <button class="icon-button" type="button" data-kit-picture-right="${index}" title="Mover para a direita" ${index === state.kitPictures.length - 1 ? "disabled" : ""}>→</button>
        <button class="icon-button danger-button" type="button" data-kit-picture-remove="${index}" title="Excluir">×</button>
      </div>
    </article>
  `).join("");
  list.querySelectorAll(".kit-picture img").forEach((image) => {
    image.addEventListener("error", () => {
      const card = image.closest("[data-kit-picture-index]");
      const index = Number(card?.dataset.kitPictureIndex);
      if (Number.isInteger(index) && index >= 0) {
        state.kitPictures.splice(index, 1);
        renderKitPictures();
      }
    }, { once: true });
  });
}

function setKitProgress(percent, message, title = "Preparando kit") {
  const root = document.querySelector("#kit-progress");
  if (!root) return;
  root.hidden = percent === null;
  if (percent === null) return;
  root.querySelector("strong").textContent = title;
  root.querySelector("span").style.width = `${Math.max(0, Math.min(100, percent))}%`;
  root.querySelector("small").textContent = message || "";
}

function applyKitPreview(preview) {
  state.kitPreview = preview;
  state.kitPendingFields = [];
  state.kitPictures = (preview.pictures || []).map((picture) => ({ ...picture, preview: picture.source }));
  const form = document.querySelector("#kit-form");
  const manualFields = document.querySelector("#kit-manual-fields")?.checked;
  form.hidden = false;
  renderKitPendingFields();
  for (const name of ["title", "sku", "gtin", "price", "stock", "listing_type_id"]) {
    if (manualFields && ["title", "sku"].includes(name)) continue;
    if (form.elements[name]) form.elements[name].value = preview[name] ?? "";
  }
  for (const name of ["package_weight", "package_height", "package_width", "package_length"]) {
    form.elements[name].value = measureInputValue(preview[name]);
  }
  if (!manualFields) form.elements.description.value = preview.description || "";
  const officialStoreField = document.querySelector("#kit-official-store-field");
  const officialStoreSelect = form.elements.official_store_id;
  const stores = preview.official_store_options || [];
  if (officialStoreField && officialStoreSelect) {
    officialStoreField.hidden = stores.length <= 1;
    officialStoreSelect.required = stores.length > 1;
    officialStoreSelect.innerHTML = stores.length > 1
      ? `<option value="">Selecione a Loja Oficial</option>${stores.map((store) => `<option value="${escapeAttr(store.value)}">${escapeText(store.label)}</option>`).join("")}`
      : stores.map((store) => `<option value="${escapeAttr(store.value)}">${escapeText(store.label)}</option>`).join("");
    officialStoreSelect.value = String(preview.official_store_id || "");
  }
  document.querySelector("[data-kit-title-counter]").textContent = `${form.elements.title.value.length}/60`;
  renderKitPictures();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderUsers() {
  const list = document.querySelector("#users-list");
  if (!list || !state.data) return;
  const roleLabels = {
    master: "Master",
    admin: "Administrador",
    manager: "Gestor",
    operator: "Operador",
    viewer: "Leitura",
    custom: "Personalizado",
  };
  if (canManageUsers() && !state.accessProfiles && !state.accessProfilesLoading) loadAccessProfiles();
  const profiles = state.accessProfiles || [];
  const profileName = (id) => profiles.find((profile) => profile.id === id)?.name || "perfil não encontrado";
  fillProfileSelects();
  const users = state.data.users || [];
  const editableRoles = canManageOAuth()
    ? ["master", "admin", "manager", "operator", "viewer", "custom"]
    : ["admin", "manager", "operator", "viewer", "custom"];
  list.innerHTML = users.map((user) => `
    <details class="user-card">
      <summary>
        <span class="user-avatar">${(user.name || user.email || "U").slice(0, 1).toUpperCase()}</span>
        <span>
          <strong>${user.name}</strong>
          <span class="meta-row"><span>${user.email}</span><span>${roleLabels[user.role] || user.role}${user.role === "custom" ? `: ${escapeText(profileName(user.profile_id))}` : ""}</span><span>${user.status || "ativo"}</span></span>
        </span>
        <span class="edit-user-button">Editar</span>
      </summary>
      <form class="user-edit-form" data-user-update="${user.id}">
        <label>Nome <input name="name" value="${escapeAttr(user.name)}" required /></label>
        <label>E-mail <input name="email" type="email" value="${escapeAttr(user.email)}" required /></label>
        <label>Papel
          <select name="role">
            ${editableRoles.map((role) => `<option value="${role}" ${user.role === role ? "selected" : ""}>${roleLabels[role]}</option>`).join("")}
          </select>
        </label>
        <label data-profile-field ${user.role === "custom" ? "" : "hidden"}>Perfil de acesso
          <select name="profile_id" data-profile-select data-selected="${escapeAttr(user.profile_id || "")}">${profileOptions(user.profile_id)}</select>
        </label>
        <label>Status
          <select name="status">
            <option value="ativo" ${user.status === "ativo" || user.status === "active" ? "selected" : ""}>Ativo</option>
            <option value="inativo" ${user.status === "inativo" || user.status === "inactive" ? "selected" : ""}>Inativo</option>
          </select>
        </label>
        <label>Nova senha <input name="password" type="password" minlength="6" autocomplete="new-password" placeholder="Deixe vazio para manter" /></label>
        <button class="mini-button success-button" type="submit">Salvar usuário</button>
      </form>
    </details>
  `).join("") || `<div class="notice">Nenhum usuário criado neste workspace.</div>`;
  renderAccessProfiles();
}

function profileOptions(selected = "") {
  const profiles = state.accessProfiles || [];
  return `<option value="">${profiles.length ? "Selecione o perfil" : "Crie um perfil de acesso primeiro"}</option>${profiles.map((profile) => `<option value="${escapeAttr(profile.id)}" ${profile.id === selected ? "selected" : ""}>${escapeText(profile.name)}</option>`).join("")}`;
}

function fillProfileSelects() {
  document.querySelectorAll("#users-form [data-profile-select]").forEach((select) => {
    const current = select.value;
    select.innerHTML = profileOptions(current);
  });
}

async function loadAccessProfiles() {
  state.accessProfilesLoading = true;
  try {
    const result = await api("/api/access-profiles", { manualProgress: false, retryPrompt: false });
    state.accessProfiles = result.profiles || [];
    state.accessCatalog = { pages: result.pages || [], reports: result.reports || [] };
  } catch (error) {
    state.accessProfiles = [];
    showToast(error.message || "Não foi possível carregar os perfis de acesso.", "error");
  } finally {
    state.accessProfilesLoading = false;
    if (state.route === "usuarios") renderUsers();
  }
}

function renderAccessProfiles() {
  const list = document.querySelector("#access-profiles-list");
  if (!list || !canManageUsers()) return;
  const catalog = state.accessCatalog || { pages: [], reports: [] };
  const pageLabel = Object.fromEntries(catalog.pages.map((page) => [page.key, page.label]));
  const reportLabel = Object.fromEntries(catalog.reports.map((report) => [report.key, report.label]));
  const users = state.data?.users || [];
  const profiles = state.accessProfiles || [];
  list.innerHTML = state.accessProfilesLoading && !state.accessProfiles
    ? `<div class="notice">Carregando perfis de acesso...</div>`
    : profiles.map((profile) => {
      const members = users.filter((user) => user.role === "custom" && user.profile_id === profile.id);
      return `<article class="access-profile-card">
        <header><strong>${escapeText(profile.name)}</strong><span class="access-mode ${profile.can_edit ? "edit" : "read"}">${profile.can_edit ? "Consulta e alterações" : "Somente consulta"}</span></header>
        ${profile.description ? `<p>${escapeText(profile.description)}</p>` : ""}
        <div class="access-chips">${(profile.pages || []).map((key) => `<span>${escapeText(pageLabel[key] || key)}</span>`).join("")}</div>
        ${(profile.reports || []).length ? `<small>Relatórios: ${(profile.reports || []).map((key) => escapeText(reportLabel[key] || key)).join(", ")}</small>` : ""}
        <small>${members.length ? `Usuários: ${members.map((user) => escapeText(user.name || user.email)).join(", ")}` : "Nenhum usuário com este perfil"}</small>
        <div class="report-actions"><button class="mini-button" type="button" data-access-profile-edit="${escapeAttr(profile.id)}">Editar</button><button class="mini-button danger-button" type="button" data-access-profile-delete="${escapeAttr(profile.id)}">Excluir</button></div>
      </article>`;
    }).join("") || `<div class="notice">Nenhum perfil criado. Clique em “Novo perfil” para criar, por exemplo, um acesso só para Compras e alguns relatórios.</div>`;
}

function openAccessProfileForm(profile = null) {
  const form = document.querySelector("#access-profile-form");
  if (!form) return;
  const catalog = state.accessCatalog || { pages: [], reports: [] };
  const pages = new Set(profile?.pages || []);
  const reports = new Set(profile?.reports || []);
  form.hidden = false;
  form.elements.id.value = profile?.id || "";
  form.elements.name.value = profile?.name || "";
  form.elements.description.value = profile?.description || "";
  form.elements.can_edit.checked = Boolean(profile?.can_edit);
  document.querySelector("#access-profile-form-title").textContent = profile ? `Editar perfil: ${profile.name}` : "Novo perfil de acesso";
  let lastGroup = "";
  document.querySelector("#access-profile-pages").innerHTML = catalog.pages.map((page) => {
    const heading = page.group !== lastGroup ? `<span class="access-group">${escapeText(page.group)}</span>` : "";
    lastGroup = page.group;
    return `${heading}<label><input type="checkbox" name="pages" value="${escapeAttr(page.key)}" ${pages.has(page.key) ? "checked" : ""} /> ${escapeText(page.label)}</label>`;
  }).join("");
  document.querySelector("#access-profile-reports").innerHTML = catalog.reports.map((report) => `<label><input type="checkbox" name="reports" value="${escapeAttr(report.key)}" ${reports.has(report.key) ? "checked" : ""} /> ${escapeText(report.label)}</label>`).join("");
  form.scrollIntoView({ behavior: "smooth", block: "start" });
  form.elements.name.focus();
}

function renderCopyItems() {
  const source = document.querySelector('select[name="source"]').value;
  const sourceAccount = connectedAccounts().find((account) => account.id === source || String(account.seller_id) === String(source));
  const list = document.querySelector("#copy-items-list");
  if (!state.catalogLoaded) {
    list.innerHTML = `<div class="notice">Carregando anúncios da origem em segundo plano...</div>`;
    loadCatalogInBackground();
    return;
  }
  const productTerm = state.copySearch.toLowerCase();
  const skuTerm = state.copySku.toLowerCase();
  const filtered = state.data.catalog.filter((item) => {
    const title = `${item.title || ""}`.toLowerCase();
    const sku = `${item.sku || ""}`.toLowerCase();
    const code = `${item.id || ""}`.toLowerCase();
    const catalogOk = state.copyCatalog === "all"
      || (state.copyCatalog === "catalog" && isCatalogListing(item))
      || (state.copyCatalog === "traditional" && !isCatalogListing(item));
    return (item.account_id === source || item.account === sourceAccount?.nickname)
      && (!productTerm || title.includes(productTerm))
      && (!skuTerm || sku.includes(skuTerm) || code.includes(skuTerm))
      && catalogOk;
  });
  const pageInfo = paginate(filtered, state.copyPage, state.copyPageSize);
  state.copyPage = pageInfo.current;
  const selectedCount = state.cloneSelectedIds.size;
  list.innerHTML = filtered.length
    ? `<div class="pagination-info">${selectedCount ? "1 anúncio selecionado" : "Selecione um anúncio para copiar"}</div>`
        + paginationHtml("copyPage", pageInfo)
        + pageInfo.items
        .map(
          (item) => `
            <label class="copy-item">
              <input type="radio" name="item_id" value="${item.id}" ${state.cloneSelectedIds.has(item.id) ? "checked" : ""} />
              ${item.thumbnail
                ? `<img class="copy-thumb" src="${item.thumbnail}" alt="${escapeAttr(item.title || item.id)}" loading="lazy" />`
                : `<span class="copy-thumb copy-thumb-empty"></span>`}
              <span class="copy-item-content">
                <span class="copy-item-heading">
                  <strong>${escapeText(item.title)}</strong>
                  <span class="listing-mode ${isCatalogListing(item) ? "catalog" : "traditional"}">${isCatalogListing(item) ? "Catálogo" : "Tradicional"}</span>
                </span>
                <span class="copy-item-meta">
                  <span>${escapeText(item.id)}</span>
                  <span>SKU ${escapeText(item.sku || "-")}</span>
                  <span>${listingTypeLabel(item.listing_type_id)}</span>
                  <span>${money.format(item.price || 0)}</span>
                  <span>Estoque ${Number(item.stock || 0)}</span>
                  <span>Loja oficial: ${escapeText(adsOfficialStore(item).label)}</span>
                </span>
              </span>
            </label>
          `
        )
        .join("")
        + paginationHtml("copyPage", pageInfo)
    : `<div class="notice">Nenhum anúncio carregado para esta origem. Em conta oficial, a sincronização vem de /users/{seller_id}/items/search.</div>`;
}

function fact(label, value) {
  return `
    <button class="fact copy-neon" type="button" data-copy="${escapeAttr(value)}" title="Copiar ${label}">
      <small>${label}</small>
      <strong>${value}</strong>
      ${copyIcon()}
    </button>
  `;
}

function formatDateBR(value) {
  if (!value || value === "Pendente" || value === "-") return value || "-";
  const text = String(value);
  const isoLike = text.match(/^\d{4}-\d{2}-\d{2}T/);
  if (isoLike) {
    const date = new Date(text);
    if (!Number.isNaN(date.getTime())) {
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();
      const hour = String(date.getHours()).padStart(2, "0");
      const minute = String(date.getMinutes()).padStart(2, "0");
      return `${day}-${month}-${year} ${hour}:${minute}`;
    }
  }
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})(.*)$/);
  if (match) return `${match[3]}-${match[2]}-${match[1]}${(match[4] || "").replace("T", " ").slice(0, 6)}`;
  return text;
}

function timeLeftBR(value, fallback = "-") {
  const deadline = new Date(value || "");
  if (Number.isNaN(deadline.getTime())) return fallback || "-";
  const seconds = Math.floor((deadline.getTime() - Date.now()) / 1000);
  const absolute = Math.abs(seconds);
  const days = Math.floor(absolute / 86400);
  const hours = Math.floor((absolute % 86400) / 3600);
  const minutes = Math.floor((absolute % 3600) / 60);
  const duration = days ? `${days}d ${hours}h ${String(minutes).padStart(2, "0")}min` : `${hours}h ${String(minutes).padStart(2, "0")}min`;
  return seconds < 0 ? `Atrasado ${duration}` : duration;
}

function copyChip(label, value) {
  return `<button class="copy-chip" type="button" data-copy="${escapeAttr(value)}" title="Copiar ${label}"><small>${label}</small><strong>${value}</strong>${copyIcon()}</button>`;
}

function escapeAttr(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function escapeText(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function normalizedMlStatus(status) {
  const value = String(status || "").toLowerCase();
  return value === "inactive" ? "paused" : value;
}

function statusLabel(status) {
  const normalized = normalizedMlStatus(status);
  const map = {
    active: "Ativo",
    paused: "Pausado",
    closed: "Encerrado",
    under_review: "Aguardando Revisão",
    winning: "Ganhando",
    losing: "Perdendo",
    sharing: "Compartilhando",
  };
  return map[normalized] || normalized || "-";
}

function shippingLabel(value) {
  const map = {
    self_service: "Mercado Envios Flex",
    drop_off: "Mercado Envios",
    fulfillment: "Mercado Envios Full",
    cross_docking: "Coleta",
    xd_drop_off: "Drop off",
  };
  return map[value] || value || "Não informado";
}

function flexStatusBadge(value) {
  const active = value === "self_service";
  return `
    <div class="fact flex-fact ${active ? "flex-active" : "flex-inactive"}" title="${shippingLabel(value)}">
      <small>Mercado Envios Flex</small>
      <strong>${active ? "ME Flex Ativo" : "ME Flex Inativo"}</strong>
    </div>
  `;
}

function listingTypeLabel(value) {
  const text = String(value || "").toLowerCase();
  if (text.includes("gold_pro") || text.includes("premium")) return "Premium";
  if (text.includes("gold_special") || text.includes("classic") || text.includes("clássico")) return "Clássico";
  return value ? value : "Não informado";
}

function competitionReasonLabel(reason) {
  const labels = {
    item_not_opted_in: "anúncio não está disputando catálogo no momento",
    "HTTP 404: {\"message\": \"No winners found\"": "sem vencedor encontrado para este catálogo",
  };
  return labels[reason] || reason;
}

function renderMeliConfig() {
  const form = document.querySelector("#meli-config-form");
  if (!form || !state.meliConfig) return;
  form.client_id.value = state.meliConfig.client_id || "";
  form.client_secret.value = state.meliConfig.client_secret_set ? "********" : "";
  form.redirect_uri.value = state.meliConfig.redirect_uri || state.meliConfig.suggested_redirect_uri || "";
}

function renderNotificationForm() {
  const cfg = state.data.notifications || {};
  const form = document.querySelector("#notifications-form");
  if (!form) return;
  form.telegram_enabled.checked = Boolean(cfg.telegram?.enabled);
  form.telegram_chat_id.value = cfg.telegram?.chat_id || "";
  const selectedTypes = cfg.telegram?.alert_types || ["stock", "catalog", "shipping", "scan"];
  form.querySelectorAll('input[name="alert_types"]').forEach((input) => {
    input.checked = selectedTypes.includes(input.value);
  });
  document.querySelector("#notification-status").textContent =
    `${cfg.telegram?.status || "Telegram pendente"}`;
}

document.querySelector(".segmented").addEventListener("click", (event) => {
  if (!event.target.matches("button")) return;
  document.querySelectorAll(".segmented button").forEach((button) => button.classList.remove("active"));
  event.target.classList.add("active");
  state.filter = event.target.dataset.filter;
  state.catalogPage = 1;
  renderCatalog();
});

document.querySelector("#stock-period-filter").addEventListener("click", (event) => {
  const button = event.target.closest("[data-stock-period]");
  if (!button) return;
  document.querySelectorAll("[data-stock-period]").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  state.stockPeriod = button.dataset.stockPeriod;
  state.stockCustomDate = "";
  state.stockCustomEndDate = "";
  state.dashboardStockPage = 1;
  document.querySelector("#stock-custom-date").value = "";
  document.querySelector("#stock-custom-end-date").value = "";
  renderDashboard();
});

document.querySelector("#stock-custom-date").addEventListener("change", (event) => {
  state.stockPeriod = "custom";
  state.stockCustomDate = event.target.value;
  if (!state.stockCustomEndDate) state.stockCustomEndDate = event.target.value;
  state.dashboardStockPage = 1;
  document.querySelectorAll("[data-stock-period]").forEach((item) => item.classList.remove("active"));
  renderDashboard();
});

document.querySelector("#stock-custom-end-date")?.addEventListener("change", (event) => {
  state.stockPeriod = "custom";
  state.stockCustomEndDate = event.target.value;
  state.dashboardStockPage = 1;
  document.querySelectorAll("[data-stock-period]").forEach((item) => item.classList.remove("active"));
});

document.querySelector("#stock-apply-period")?.addEventListener("click", () => {
  const start = document.querySelector("#stock-custom-date")?.value || "";
  const end = document.querySelector("#stock-custom-end-date")?.value || "";
  if (!start || !end) return showToast("Informe a data inicial e a data final.", "error");
  if (end < start) return showToast("A data final não pode ser anterior à data inicial.", "error");
  state.stockPeriod = "custom";
  state.stockCustomDate = start;
  state.stockCustomEndDate = end;
  state.dashboardStockPage = 1;
  document.querySelectorAll("[data-stock-period]").forEach((item) => item.classList.remove("active"));
  renderDashboard();
});

document.querySelector("#alert-type-filter").addEventListener("click", (event) => {
  const button = event.target.closest("[data-alert-type]");
  if (!button) return;
  document.querySelectorAll("[data-alert-type]").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  state.alertType = button.dataset.alertType;
  state.alertsPage = 1;
  renderAlerts();
});

document.querySelector("#alert-period-filter").addEventListener("click", (event) => {
  const button = event.target.closest("[data-alert-period]");
  if (!button) return;
  document.querySelectorAll("[data-alert-period]").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  state.alertPeriod = button.dataset.alertPeriod;
  state.alertCustomDate = "";
  state.alertsPage = 1;
  document.querySelector("#alert-custom-date").value = "";
  renderAlerts();
});

document.querySelector("#alert-custom-date").addEventListener("change", (event) => {
  state.alertPeriod = "custom";
  state.alertCustomDate = event.target.value;
  state.alertsPage = 1;
  document.querySelectorAll("[data-alert-period]").forEach((item) => item.classList.remove("active"));
  renderAlerts();
});

document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const value = button.dataset.copy || "";
  try {
    await navigator.clipboard.writeText(value);
    button.classList.add("copied");
    setTimeout(() => button.classList.remove("copied"), 900);
  } catch (error) {
    button.classList.add("copied");
    setTimeout(() => button.classList.remove("copied"), 900);
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page-key][data-page]");
  if (!button) return;
  const key = button.dataset.pageKey;
  const page = Number(button.dataset.page || 1);
  if (!(key in state)) return;
  state[key] = page;
  if (key === "catalogPage") renderCatalog();
  if (key === "adsPage") renderAds();
  if (key === "copyPage") renderCopyItems();
  if (key === "alertsPage") renderAlerts();
  if (key === "scanPage") renderScan();
  if (key === "competitorsPage") renderCompetitors();
  if (key === "statisticsPage") renderStatistics();
  if (key === "brandSalesReportPage") renderBrandSalesReport();
  if (key === "salesReportPage") renderSalesReport();
  if (key === "equalizationPage") renderEqualizationReports();
  if (key === "priceChangesPage") renderPriceChanges();
  if (key === "costsPage") renderCosts();
  if (key === "purchasePage") renderPurchases();
  if (key === "returnsPage") loadReturns(true);
  if (key === "customersPage") loadCustomers();
  if (["dashboardStockPage", "dashboardCatalogPage", "dashboardShipmentPage", "dashboardSalesPage", "dashboardTopSkuPage"].includes(key)) renderDashboard();
});

document.querySelector("#customers-sync-form")?.addEventListener("change", (event) => {
  if (event.target.name === "period") updateCustomerSyncFields();
});

document.querySelector("#customers-sync")?.addEventListener("click", syncCustomers);

document.querySelector("#customers-filters")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  state.customersPage = 1;
  await loadCustomers();
});

document.querySelector("#customers-clear-filters")?.addEventListener("click", async () => {
  const form = document.querySelector("#customers-filters");
  form?.reset();
  state.customersPage = 1;
  await loadCustomers();
});

document.querySelector("#customers-list")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-customer-detail]");
  if (button) openCustomerDetail(button.dataset.customerDetail);
});

document.querySelector("#customer-detail-dialog")?.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-customer-detail]")) event.currentTarget.close();
});

document.querySelector("#dashboard-shipment-account")?.addEventListener("change", (event) => {
  state.dashboardShipmentAccount = event.target.value;
  state.dashboardShipmentPage = 1;
  renderDashboard();
});

document.querySelector('#dashboard-stock-account')?.addEventListener('change', e => {state.dashboardStockAccount=e.target.value;state.dashboardStockPage=1;renderDashboard();});
document.querySelector("#dashboard-sales-account")?.addEventListener("change", (event) => {
  state.dashboardSalesAccount = event.target.value;
  state.dashboardSalesPage = 1;
  renderDashboard();
});

document.querySelector("#download-bulk-sheet")?.addEventListener("click", downloadBulkSpreadsheet);
document.querySelector("#import-bulk-sheet")?.addEventListener("click", () => document.querySelector("#bulk-sheet-file")?.click());
document.querySelector("#bulk-sheet-file")?.addEventListener("change", (event) => {
  importBulkSpreadsheet(event.target.files?.[0]);
  event.target.value = "";
});
document.querySelector("#spreadsheet-preview")?.addEventListener("click", (event) => {
  const apply = event.target.closest("[data-apply-spreadsheet]");
  if (apply) applyBulkSpreadsheet(apply);
  if (event.target.closest("[data-close-spreadsheet]")) {
    state.spreadsheetPreview = null;
    renderSpreadsheetPreview();
  }
});

document.querySelector("#statistics-form")?.addEventListener("change", (event) => {
  if (event.target.name === "period") updateStatisticsPeriodFields();
  if (["account", "sku", "brand", "min_available_days", "period", "flex", "specific_date", "specific_month", "date_from", "date_to"].includes(event.target.name)) {
    state.statistics = null;
    state.statisticsJobId = "";
    state.statisticsAttempted = false;
    state.statisticsError = "";
    state.statisticsPage = 1;
    renderStatistics();
  }
  if (event.target.name === "report_type") {
    updateStatisticsReportFields();
    state.statistics = null;
    state.statisticsJobId = "";
    state.statisticsAttempted = false;
    state.statisticsError = "";
    state.statisticsPage = 1;
    renderStatistics();
  }
  if (event.target.name === "page_size") {
    state.statisticsPageSize = Number(event.target.value || 50);
    state.statisticsPage = 1;
    renderStatistics();
  }
});

document.querySelector("#statistics-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  state.statisticsPage = 1;
  await loadStatistics();
});

document.querySelector("#analytics-form")?.addEventListener("change", (event) => {
  if (event.target.name === "period") updateAnalyticsPeriodFields();
  state.analytics = null;
  state.analyticsError = "";
  state.analyticsJobId = "";
  renderAnalytics();
});

document.querySelector("#analytics-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  await loadAnalytics();
});

const analyticsContent = document.querySelector("#analytics-content");

function hideAnalyticsDonutTooltips(except = null) {
  analyticsContent?.querySelectorAll("[data-donut-floating-tooltip]").forEach((tooltip) => {
    if (tooltip !== except) tooltip.hidden = true;
  });
}

function showAnalyticsDonutTooltip(segment, clientX, clientY) {
  const block = segment?.closest(".analytics-donut-block");
  const tooltip = block?.querySelector("[data-donut-floating-tooltip]");
  if (!block || !tooltip) return;
  hideAnalyticsDonutTooltips(tooltip);
  const color = segment.dataset.tooltipColor || "#137de0";
  const hex = color.replace("#", "");
  const red = Number.parseInt(hex.slice(0, 2), 16) || 0;
  const green = Number.parseInt(hex.slice(2, 4), 16) || 0;
  const blue = Number.parseInt(hex.slice(4, 6), 16) || 0;
  const textColor = (red * 299 + green * 587 + blue * 114) / 1000 > 150 ? "#101722" : "#ffffff";
  tooltip.style.setProperty("--analytics-tooltip-color", color);
  tooltip.style.setProperty("--analytics-tooltip-text", textColor);
  tooltip.innerHTML = `<strong>${escapeText(segment.dataset.tooltipLabel || "—")}</strong><span>${escapeText(segment.dataset.tooltipDetail || "")}</span>`;
  tooltip.hidden = false;
  const blockRect = block.getBoundingClientRect();
  const segmentRect = segment.getBoundingClientRect();
  const pointerX = Number.isFinite(clientX) ? clientX : segmentRect.left + segmentRect.width / 2;
  const pointerY = Number.isFinite(clientY) ? clientY : segmentRect.top + segmentRect.height / 2;
  const gap = 14;
  let left = pointerX - blockRect.left + gap;
  let top = pointerY - blockRect.top - tooltip.offsetHeight / 2;
  if (left + tooltip.offsetWidth > blockRect.width - 6) {
    left = pointerX - blockRect.left - tooltip.offsetWidth - gap;
  }
  left = Math.max(6, Math.min(left, blockRect.width - tooltip.offsetWidth - 6));
  top = Math.max(6, Math.min(top, blockRect.height - tooltip.offsetHeight - 6));
  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

analyticsContent?.addEventListener("pointermove", (event) => {
  const segment = event.target.closest?.("[data-donut-tooltip]");
  if (segment) showAnalyticsDonutTooltip(segment, event.clientX, event.clientY);
  else hideAnalyticsDonutTooltips();
});

analyticsContent?.addEventListener("pointerleave", () => hideAnalyticsDonutTooltips());

analyticsContent?.addEventListener("focusin", (event) => {
  const segment = event.target.closest?.("[data-donut-tooltip]");
  if (segment) showAnalyticsDonutTooltip(segment);
});

analyticsContent?.addEventListener("focusout", (event) => {
  if (event.target.closest?.("[data-donut-tooltip]")) hideAnalyticsDonutTooltips();
});

analyticsContent?.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-expand-other-brands]");
  if (!trigger) return;
  const block = trigger.closest(".analytics-donut-block");
  const detail = block?.querySelector("[data-other-brands-detail]");
  if (!detail) return;
  const willOpen = detail.hidden;
  detail.hidden = !willOpen;
  block.querySelectorAll("[data-expand-other-brands]").forEach((node) => {
    node.setAttribute("aria-expanded", String(willOpen));
  });
  if (willOpen) detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.querySelector("#sales-report-form")?.addEventListener("change", (event) => {
  if (event.target.name === "period") updateSalesReportPeriodFields();
  if (event.target.name === "page_size") {
    state.salesReportPageSize = Number(event.target.value || 50);
    state.salesReportPage = 1;
    renderSalesReport();
  }
});

document.querySelector("#sales-report-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  await loadSalesReport();
});

document.querySelector("#returns-filters")?.addEventListener("change", (event) => {
  if (event.target.name === "period") {
    document.querySelectorAll(".returns-custom-date").forEach((node) => {
      node.hidden = event.target.value !== "custom";
    });
  }
});

document.querySelector("#returns-filters")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  Object.assign(state.returnsFilters, {
    account: form.elements.account.value || "all",
    period: form.elements.period.value || "90",
    dateFrom: form.elements.date_from.value || "",
    dateTo: form.elements.date_to.value || "",
    status: form.elements.status.value || "all",
    defect: form.elements.defect.value || "all",
    cost: form.elements.cost.value || "all",
    sku: form.elements.sku.value.trim(),
    query: form.elements.q.value.trim(),
    sort: form.elements.sort.value || "date_desc",
  });
  state.returnsPageSize = Number(form.elements.per_page.value || 20);
  state.returnsPage = 1;
  try {
    returnsDateRange();
    await loadReturns(true);
  } catch (error) {
    showToast(error.message || "Revise os filtros da Central de Devoluções.", "error");
  }
});

document.querySelectorAll("[data-clear-return-field]").forEach((button) => button.addEventListener("click", () => {
  const form = document.querySelector("#returns-filters");
  const input = form?.elements?.[button.dataset.clearReturnField];
  if (!input) return;
  input.value = "";
  input.focus({ preventScroll: true });
}));

document.querySelector("#returns-clear-filters")?.addEventListener("click", async () => {
  Object.assign(state.returnsFilters, {
    account: "all",
    period: "90",
    dateFrom: "",
    dateTo: "",
    status: "all",
    defect: "all",
    cost: "all",
    sku: "",
    query: "",
    sort: "date_desc",
  });
  state.returnsPage = 1;
  state.returnsPageSize = 20;
  hydrateReturnsFilters();
  await loadReturns(true);
});

document.querySelector("#returns-sync")?.addEventListener("click", syncReturns);

document.querySelector("#reports-section-select")?.addEventListener("change", (event) => {
  state.reportsSection = event.target.value;
  state.equalizationReady = false;
  renderReportsHub();
});

document.querySelector("#run-equalization-report")?.addEventListener("click", () => {
  if (!state.equalizationType) {
    showToast("Selecione qual relatório deseja consultar.", "error");
    return;
  }
  state.equalizationReady = true;
  state.equalizationPage = 1;
  if (!state.catalogLoaded) loadCatalogInBackground();
  renderEqualizationReports();
});

document.querySelector("#brand-sales-report-form")?.addEventListener("change", (event) => {
  if (event.target.name === "period") updateBrandSalesReportPeriodFields();
  if (event.target.name === "page_size") {
    state.brandSalesReportPageSize = Number(event.target.value || 50);
    state.brandSalesReportPage = 1;
    renderBrandSalesReport();
  }
});

document.querySelector("#brand-sales-report-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  await loadBrandSalesReport();
});

document.querySelector("#purchase-opportunity-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  await loadPurchaseOpportunities();
});

[
  ["#purchase-opportunity-search", "purchaseOpportunitySearch"],
  ["#purchase-opportunity-level", "purchaseOpportunityLevel"],
  ["#purchase-opportunity-sort", "purchaseOpportunitySort"],
].forEach(([selector, key]) => {
  ["input", "change"].forEach((eventName) => document.querySelector(selector)?.addEventListener(eventName, (event) => {
    state[key] = event.target.value;
    renderPurchaseOpportunities();
  }));
});

document.querySelector("#purchase-opportunity-results")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-use-opportunity]");
  if (!button) return;
  const row = (state.purchaseOpportunities?.rows || []).find((item) => String(item.catalog_product_id || item.id) === button.dataset.useOpportunity);
  const form = document.querySelector("#purchase-calculator-form");
  const status = document.querySelector("#purchase-reference-status");
  if (!row || !form) return;
  form.elements.product.value = row.title || "";
  form.elements.comparable_sku.value = "";
  setPurchaseCalculatorValue(form, "sale_price", row.winner_price);
  if (status) {
    status.className = "purchase-reference-status purchase-positive";
    status.innerHTML = `<strong>Oportunidade #${Number(row.position || 0).toLocaleString("pt-BR")}</strong><span>Preço vencedor e produto carregados. Complete custo, tarifas e demanda antes de avaliar.</span>`;
  }
  document.querySelector(".purchase-calculator-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  form.elements.supplier_cost?.focus({ preventScroll: true });
});

document.querySelector("#purchase-analysis-form")?.addEventListener("change", (event) => {
  if (event.target.name === "period") updatePurchasePeriodFields();
});

document.querySelector("#purchase-analysis-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  await loadPurchaseAnalysis();
});

document.querySelectorAll("[data-purchase-profile]").forEach((button) => button.addEventListener("click", () => {
  const form = document.querySelector("#purchase-analysis-form");
  if (!form) return;
  const profiles = {
    lean: { review: 7, service: 90 },
    balanced: { review: 15, service: 95 },
    protected: { review: 30, service: 99 },
  };
  const profile = profiles[button.dataset.purchaseProfile] || profiles.balanced;
  form.elements.review_days.value = profile.review;
  form.elements.service_level.value = profile.service;
  document.querySelectorAll("[data-purchase-profile]").forEach((current) => current.classList.toggle("active", current === button));
}));

[
  ["#purchase-search", "purchaseSearch"],
  ["#purchase-abc", "purchaseAbc"],
  ["#purchase-xyz", "purchaseXyz"],
  ["#purchase-decision", "purchaseDecision"],
  ["#purchase-page-size", "purchasePageSize"],
].forEach(([selector, key]) => {
  ["input", "change"].forEach((eventName) => document.querySelector(selector)?.addEventListener(eventName, (event) => {
    state[key] = key === "purchasePageSize" ? Number(event.target.value || 50) : event.target.value;
    state.purchasePage = 1;
    renderPurchases();
  }));
});

document.querySelector('#purchase-calculator-form input[name="comparable_sku"]')?.addEventListener("change", (event) => {
  applyPurchaseReference(event.target.value);
});

document.querySelector("#purchase-calculator-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    renderPurchaseCalculatorResult(calculatePurchaseViability(event.target));
  } catch (error) {
    showToast(error.message || "Não foi possível calcular a compra.", "error");
  }
});

document.querySelector("#purchase-calculator-form")?.addEventListener("reset", () => {
  window.setTimeout(() => {
    const root = document.querySelector("#purchase-calculator-results");
    const status = document.querySelector("#purchase-reference-status");
    if (root) root.innerHTML = "";
    if (status) {
      status.className = "purchase-reference-status";
      status.textContent = "Nenhuma referência selecionada. Preencha as premissas manualmente ou escolha um SKU comparável.";
    }
  }, 0);
});

document.addEventListener("click", (event) => {
  const clearButton = event.target.closest("[data-clear-input]");
  if (clearButton) {
    const input = document.getElementById(clearButton.dataset.clearInput);
    if (input) {
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus({ preventScroll: true });
    }
    return;
  }
  const calculator = event.target.closest("[data-stock-calculator]");
  if (calculator) {
    openStockCalculator((state.statistics?.rows || [])[Number(calculator.dataset.stockCalculator)]);
    return;
  }
  const button = event.target.closest("[data-export-report]");
  if (button) downloadReport(button);
  const clipsButton = event.target.closest("#refresh-clips-report");
  if (clipsButton) refreshMediaReport(clipsButton, "clips");
  const photosButton = event.target.closest("#refresh-photos-report");
  if (photosButton) refreshMediaReport(photosButton, "photos");
  const descriptionsButton = event.target.closest("#refresh-descriptions-report");
  if (descriptionsButton) refreshMediaReport(descriptionsButton, "descriptions");
});

[
  ["#catalog-account-filter", "catalogAccount"],
  ["#catalog-search", "catalogSearch"],
  ["#catalog-ml-status-filter", "catalogMlStatus"],
  ["#catalog-stock-filter", "catalogStock"],
  ["#catalog-sales-filter", "catalogSales"],
  ["#catalog-no-sale-days", "catalogNoSaleDays"],
  ["#ads-account-filter", "adsAccount"],
  ["#ads-official-store-filter", "adsOfficialStore"],
  ["#ads-product-filter", "adsProduct"],
  ["#ads-brand-filter", "adsBrand"],
  ["#ads-sku-filter", "adsSku"],
  ["#ads-code-filter", "adsCode"],
  ["#ads-status-filter", "adsStatus"],
  ["#ads-listing-type-filter", "adsListingType"],
  ["#ads-catalog-filter", "adsCatalog"],
  ["#ads-flex-filter", "adsFlex"],
  ["#ads-pickup-filter", "adsPickup"],
  ["#ads-availability-filter", "adsAvailability"],
  ["#ads-profit-filter", "adsProfit"],
  ["#costs-search", "costsSearch"],
  ["#costs-status-filter", "costsStatus"],
  ["#costs-registration-filter", "costsRegistration"],
  ["#costs-page-size", "costsPageSize"],
  ["#copy-product-filter", "copySearch"],
  ["#copy-sku-filter", "copySku"],
  ["#copy-catalog-filter", "copyCatalog"],
  ["#copy-page-size", "copyPageSize"],
  ["#equalization-report-type", "equalizationType"],
  ["#equalization-account-filter", "equalizationAccount"],
  ["#equalization-status-filter", "equalizationStatus"],
  ["#equalization-modality-filter", "equalizationModality"],
  ["#equalization-search", "equalizationSearch"],
  ["#equalization-page-size", "equalizationPageSize"],
].forEach(([selector, key]) => {
  document.addEventListener("input", (event) => {
    if (!event.target.matches(selector)) return;
    state[key] = key === "catalogNoSaleDays"
      ? Math.max(1, Number(event.target.value) || 30)
      : ["copyPageSize", "equalizationPageSize", "costsPageSize"].includes(key)
        ? Number(event.target.value || 20)
        : event.target.value;
    if (key === "copyPageSize") localStorage.setItem("competidor-copy-page-size", String(state.copyPageSize));
    if (key.startsWith("catalog")) {
      state.catalogPage = 1;
      scheduleRender("catalog", renderCatalog);
    }
    if (key === "adsAccount") state.adsOfficialStore = "all";
    if (key.startsWith("ads")) {
      state.adsPage = 1;
      scheduleRender("ads", renderAds);
    }
    if (key.startsWith("copy")) {
      state.copyPage = 1;
      scheduleRender("copy", renderCopyItems);
    }
    if (key.startsWith("equalization")) {
      state.equalizationPage = 1;
      if (["equalizationType", "equalizationAccount", "equalizationStatus", "equalizationModality"].includes(key)) {
        state.equalizationReady = false;
      }
      scheduleRender("equalization", renderEqualizationReports);
    }
    if (key.startsWith("costs")) {
      state.costsPage = 1;
      scheduleRender("costs", renderCosts);
    }
  });
  document.addEventListener("change", (event) => {
    if (!event.target.matches(selector)) return;
    state[key] = ["copyPageSize", "equalizationPageSize", "costsPageSize"].includes(key) ? Number(event.target.value || 20) : event.target.value;
    if (key === "copyPageSize") localStorage.setItem("competidor-copy-page-size", String(state.copyPageSize));
    if (key.startsWith("catalog")) {
      state.catalogPage = 1;
      renderCatalog();
    }
    if (key.startsWith("ads")) {
      state.adsPage = 1;
      renderAds();
    }
    if (key.startsWith("copy")) {
      state.copyPage = 1;
      renderCopyItems();
    }
    if (key.startsWith("equalization")) {
      state.equalizationPage = 1;
      if (["equalizationType", "equalizationAccount", "equalizationStatus", "equalizationModality"].includes(key)) {
        state.equalizationReady = false;
      }
      renderEqualizationReports();
    }
    if (key.startsWith("costs")) {
      state.costsPage = 1;
      renderCosts();
    }
  });
});

function parseBrazilianMoney(value) {
  if (typeof value === "number") return Number.isFinite(value) ? value : NaN;
  const text = String(value ?? "").trim().replace(/^R\$\s*/, "");
  if (!text) return NaN;
  // A period followed by groups of three digits is a Brazilian thousands separator.
  // Never reinterpret 2.250 (after deleting ,00) as 2.25.
  if (/^-?\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(text)) return Number(text.replace(/\./g, "").replace(",", "."));
  if (/^-?\d+(?:,\d{1,2})?$/.test(text)) return Number(text.replace(",", "."));
  if (/^-?\d+\.\d{1,2}$/.test(text)) return Number(text);
  return NaN;
}

// Accepts what people actually type in a cost field: "12,50", "R$ 12,50",
// "1.250", "1.250,75", "1250.75" or "1,250.75".
function parseCostInput(value) {
  const text = String(value ?? "").replace(/R\$|\s/gi, "");
  if (!text || !/^\d[\d.,]*$/.test(text)) return NaN;
  const lastDot = text.lastIndexOf("."), lastComma = text.lastIndexOf(",");
  if (lastDot >= 0 && lastComma >= 0) {
    const decimal = lastComma > lastDot ? "," : ".";
    const thousands = decimal === "," ? /\./g : /,/g;
    return Number(text.replace(thousands, "").replace(decimal, "."));
  }
  if (lastComma >= 0) return /^\d{1,3}(,\d{3})+$/.test(text) && text.split(",").length > 2 ? Number(text.replace(/,/g, "")) : Number(text.replace(",", "."));
  if (lastDot >= 0) return /^\d{1,3}(\.\d{3})+$/.test(text) ? Number(text.replace(/\./g, "")) : Number(text);
  return Number(text);
}

function formatCostInput(value) {
  const number = Number(value);
  return value === null || value === undefined || value === "" || !Number.isFinite(number)
    ? "" : number.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function parseLocalizedNumber(value) {
  const text = String(value ?? "").trim();
  if (!text) return NaN;
  return Number(text.includes(",") ? text.replace(/\./g, "").replace(",", ".") : text);
}

document.querySelector('#sales-reconcile-form')?.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget, button = form.querySelector('button'), status = document.querySelector('#sales-reconcile-status');
  button.disabled = true;
  form.querySelectorAll('input').forEach(input => input.disabled = true);
  document.querySelector('#sales-reconcile-results').textContent = '';
  try {
    status.textContent = 'Conferindo os pedidos oficiais por mês e conta…';
    const queued = await api('/api/sales/reconcile', {method:'POST', body:JSON.stringify({month_from:form.elements.month_from.value, month_to:form.elements.month_to.value})});
    const result = await waitForAsyncOperation(queued, message => status.textContent = message);
    document.querySelector('#sales-reconcile-results').innerHTML = result.results.map(row => `<p><strong>${escapeText(row.month)} · ${escapeText(row.account)}</strong> — ${row.status === 'ok' ? `${row.orders} pedidos · ${money.format(row.amount)}${row.previous_orders != null ? ` (antes: ${row.previous_orders} pedidos · ${money.format(row.previous_amount)})` : ''}` : `Não atualizado: ${escapeText(row.error)}`}</p>`).join('');
    status.textContent = result.failed ? 'Há contas pendentes. Confira os motivos abaixo e tente novamente.' : 'Conferência concluída. Totais atualizados por mês e conta.';
    await load();
  } catch (error) { status.textContent = error.message; }
  finally { button.disabled = false; form.querySelectorAll('input').forEach(input => input.disabled = false); }
});

async function persistSkuCost(sku, cost, remove = false) {
  const result = await api("/api/costs/save", {
    method: "POST",
    body: JSON.stringify({ sku, cost, delete: remove }),
  });
  state.data.sku_costs = result.sku_costs || {};
  renderCosts();
  if (state.route === "anuncios") renderAds();
  else if (state.route === "catalogo") renderCatalog();
  else if (state.route === "dashboard") renderDashboard();
  if (remove) showToast(`Custo do SKU ${sku} removido.`);
  else showToast(`Custo do SKU ${sku} salvo com sucesso.`);
}

document.querySelector("#costs-list")?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || !event.target.matches("[data-cost-value]")) return;
  event.preventDefault();
  event.target.closest("[data-cost-row]")?.querySelector("[data-save-cost]")?.click();
});

document.querySelector("#costs-list")?.addEventListener("click", async (event) => {
  const save = event.target.closest("[data-save-cost]");
  const remove = event.target.closest("[data-delete-cost]");
  if (!save && !remove) return;
  const sku = (save || remove).dataset.saveCost || (save || remove).dataset.deleteCost;
  const row = (save || remove).closest("[data-cost-row]");
  const cost = parseCostInput(row?.querySelector("[data-cost-value]")?.value);
  if (save && (!Number.isFinite(cost) || cost < 0)) {
    showToast("Informe um custo válido, por exemplo 12,50 ou 1.250,00.", "error");
    return;
  }
  const button = save || remove;
  button.disabled = true;
  try {
    await persistSkuCost(sku, cost, Boolean(remove));
  } catch (error) {
    showToast(error.message || "Não foi possível atualizar o custo.", "error");
  } finally {
    if (button.isConnected) button.disabled = false;
  }
});

document.querySelector("#clear-ads-filters")?.addEventListener("click", () => {
  Object.assign(state, {
    adsAccount: "all",
    adsOfficialStore: "all",
    adsProduct: "",
    adsBrand: "",
    adsSku: "",
    adsCode: "",
    adsStatus: "all",
    adsListingType: "all",
    adsCatalog: "all",
    adsFlex: "all",
    adsPickup: "all",
    adsAvailability: "all",
    adsProfit: "all",
    adsPage: 1,
  });
  const values = {
    "#ads-account-filter": "all",
    "#ads-official-store-filter": "all",
    "#ads-product-filter": "",
    "#ads-brand-filter": "",
    "#ads-sku-filter": "",
    "#ads-code-filter": "",
    "#ads-status-filter": "all",
    "#ads-listing-type-filter": "all",
    "#ads-catalog-filter": "all",
    "#ads-flex-filter": "all",
    "#ads-pickup-filter": "all",
    "#ads-profit-filter": "all",
  };
  Object.entries(values).forEach(([selector, value]) => {
    const input = document.querySelector(selector);
    if (input) input.value = value;
  });
  renderListingRouteStable();
});

document.querySelector("#ads-list")?.addEventListener("click", async (event) => {
  const summary = event.target.closest("[data-load-description]");
  if (!summary) return;
  event.preventDefault();
  const itemId = summary.dataset.loadDescription;
  const accountId = summary.dataset.accountId;
  const details = summary.closest("details");
  if (details?.open) {
    state.openDescriptions.delete(itemId);
    details.open = false;
    return;
  }
  state.openDescriptions.add(itemId);
  if (state.itemDescriptions[itemId]?.loaded || state.itemDescriptions[itemId]?.loading) {
    details.open = true;
    return;
  }
  state.itemDescriptions[itemId] = { loading: true, loaded: false, value: "" };
  details.open = true;
  const textarea = details.querySelector("[data-description-text]");
  const status = details.querySelector(".ad-description-actions small");
  const saveButton = details.querySelector('.ad-description-actions button[type="submit"]');
  if (textarea) textarea.disabled = true;
  if (status) status.textContent = "Carregando descrição oficial...";
  if (saveButton) saveButton.disabled = true;
  try {
    const queued = await api("/api/meli/item/description", {
      method: "POST",
      body: JSON.stringify({ action: "read", item_id: itemId, account_id: accountId }),
    });
    const result = await waitForAsyncOperation(queued);
    state.itemDescriptions[itemId] = { loading: false, loaded: true, value: result.description || "" };
    if (textarea) {
      textarea.value = result.description || "";
      textarea.disabled = false;
    }
    if (status) status.textContent = "Descrição oficial carregada";
    if (saveButton) saveButton.disabled = false;
  } catch (error) {
    state.itemDescriptions[itemId] = { loading: false, loaded: false, value: "" };
    if (textarea) textarea.disabled = false;
    if (status) status.textContent = "Não foi possível carregar a descrição oficial";
    showToast(error.message || "Não foi possível carregar a descrição.", "error");
  }
});

document.querySelector("#ads-inventory-summary")?.addEventListener("toggle", (event) => {
  if (!event.target.matches(".kit-inventory-summary")) return;
  state.kitInventoryOpen = event.target.open;
}, true);

document.querySelector("#ads-list")?.addEventListener("change", async (event) => {
  const checkbox = event.target.closest("[data-select-ad]");
  if (checkbox) {
    if (checkbox.checked) state.adsSelectedIds.add(checkbox.dataset.selectAd);
    else state.adsSelectedIds.delete(checkbox.dataset.selectAd);
    checkbox.closest(".ad-item")?.classList.toggle("selected", checkbox.checked);
    updateBulkPriceBar();
    return;
  }

  const upload = event.target.closest("[data-picture-upload]");
  if (!upload) return;
  const itemId = upload.dataset.pictureUpload;
  const cached = state.itemPictures[itemId];
  const files = [...(upload.files || [])];
  upload.value = "";
  if (!cached?.loaded || !files.length) return;
  if ((cached.pictures?.length || 0) + files.length > 12) {
    showToast("O Mercado Livre permite no máximo 12 fotos por anúncio.", "error");
    return;
  }
  cached.loading = true;
  refreshAdPictureEditor(itemId);
  try {
    for (const file of files) {
      if (!/^image\/(jpeg|png)$/i.test(file.type || "")) throw new Error(`${file.name}: formato não aceito. Use JPG ou PNG.`);
      if (file.size > 10 * 1024 * 1024) throw new Error(`${file.name}: a imagem deve ter no máximo 10 MB.`);
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(new Error(`Não foi possível ler ${file.name}.`));
        reader.readAsDataURL(file);
      });
      const dimensions = await new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
        image.onerror = () => reject(new Error(`${file.name}: imagem inválida.`));
        image.src = dataUrl;
      });
      if (dimensions.width < 500 || dimensions.height < 500) {
        throw new Error(`${file.name}: use no mínimo 500 x 500 px.`);
      }
      const queued = await api("/api/meli/item/pictures", {
        method: "POST",
        body: JSON.stringify({
          action: "upload",
          item_id: itemId,
          account_id: upload.dataset.accountId,
          filename: file.name,
          data_url: dataUrl,
          width: dimensions.width,
          height: dimensions.height,
        }),
      });
      const result = await waitForAsyncOperation(queued);
      cached.pictures.push({ ...(result.picture || {}), preview: dataUrl });
    }
    cached.error = "";
    showToast(`${files.length} foto(s) adicionada(s). Salve para aplicar no Mercado Livre.`, "success");
  } catch (error) {
    cached.error = error.message || "Não foi possível adicionar as fotos.";
    showToast(cached.error, "error");
  } finally {
    cached.loading = false;
    refreshAdPictureEditor(itemId);
  }
});

document.querySelector("#ads-bulk-price")?.addEventListener("click", async (event) => {
  if (event.target.closest("[data-clear-selected-ads]")) {
    state.adsSelectedIds.clear();
    renderAds();
    return;
  }
  if (event.target.closest("[data-select-visible-ads]")) {
    document.querySelectorAll("#ads-list [data-select-ad]").forEach((input) => state.adsSelectedIds.add(input.dataset.selectAd));
    renderAds();
    return;
  }
  const flexButton = event.target.closest("[data-bulk-remove-flex]");
  const activateFlexButton = event.target.closest("[data-bulk-activate-flex]");
  const flexActionButton = flexButton || activateFlexButton;
  if (flexActionButton) {
    const activate = Boolean(activateFlexButton);
    flexActionButton.disabled = true;
    state.bulkPriceProgress = {
      status: "running",
      message: `Adicionando ${activate ? "ativações" : "remoções"} do Flex à fila prioritária...`,
      completed: 0,
      total: state.adsSelectedIds.size,
      percent: 0,
      results: [],
      operation: activate ? "flex_activate" : "flex_remove",
    };
    renderBulkPriceProgress();
    try {
      const queued = await api(activate ? "/api/meli/items/bulk-activate-flex" : "/api/meli/items/bulk-remove-flex", {
        method: "POST",
        body: JSON.stringify({ item_ids: [...state.adsSelectedIds] }),
      });
      const result = await waitForAsyncOperation(queued, (message, job) => {
        state.bulkPriceProgress = {
          ...state.bulkPriceProgress,
          status: job?.status || "running",
          message: message || `${activate ? "Ativando" : "Removendo"} Mercado Envios Flex...`,
          completed: Number(job?.completed || 0),
          total: Number(job?.total || state.adsSelectedIds.size),
          percent: Number(job?.percent || 0),
        };
        renderBulkPriceProgress();
      });
      const updatedIds = new Set((result.results || []).filter((row) => row.status === "updated").map((row) => row.item_id));
      state.data.catalog = state.data.catalog.map((item) => updatedIds.has(item.id)
        ? { ...item, shipping_logistic_type: activate ? "self_service" : "drop_off", updated_at: new Date().toISOString() }
        : item);
      state.bulkPriceProgress = {
        status: "completed",
        operation: activate ? "flex_activate" : "flex_remove",
        message: result.failed ? "Alguns anúncios precisam de nova tentativa." : `Mercado Envios Flex ${activate ? "ativado" : "removido"} nos anúncios válidos.`,
        completed: (result.results || []).length,
        total: (result.results || []).length,
        percent: 100,
        failed: Number(result.failed || 0),
        results: result.results || [],
      };
      showToast(`${result.updated || 0} anúncio(s) tiveram o Flex ${activate ? "ativado" : "removido"}.`, result.failed ? "error" : "success");
      renderAds();
    } catch (error) {
      state.bulkPriceProgress = { ...state.bulkPriceProgress, status: "error", message: error.message || `Falha ao ${activate ? "ativar" : "remover"} o Flex.` };
      renderBulkPriceProgress();
      showToast(error.message || `Não foi possível ${activate ? "ativar" : "remover"} o Flex em massa.`, "error");
    } finally {
      flexActionButton.disabled = state.adsSelectedIds.size === 0;
    }
    return;
  }
  const pickupActivateButton = event.target.closest("[data-bulk-activate-pickup]");
  const pickupRemoveButton = event.target.closest("[data-bulk-remove-pickup]");
  const deleteAdsButton = event.target.closest("[data-bulk-delete-ads]");
  const bulkActionButton = pickupActivateButton || pickupRemoveButton || deleteAdsButton;
  if (bulkActionButton) {
    const deleting = Boolean(deleteAdsButton);
    const activating = Boolean(pickupActivateButton);
    const selected = [...state.adsSelectedIds];
    if (deleting && !window.confirm(`Excluir definitivamente ${selected.length} anúncio(s) do Mercado Livre? Esta ação não pode ser desfeita.`)) return;
    const endpoint = deleting
      ? "/api/meli/items/bulk-delete"
      : activating ? "/api/meli/items/bulk-activate-pickup" : "/api/meli/items/bulk-remove-pickup";
    bulkActionButton.disabled = true;
    state.bulkPriceProgress = {
      status: "running",
      message: deleting ? "Excluindo anúncios no Mercado Livre..." : `${activating ? "Ativando" : "Desativando"} retirada pessoal...`,
      completed: 0,
      total: selected.length,
      percent: 0,
      results: [],
      operation: deleting ? "delete" : activating ? "pickup_activate" : "pickup_remove",
    };
    renderBulkPriceProgress();
    try {
      const queued = await api(endpoint, { method: "POST", body: JSON.stringify({ item_ids: selected }) });
      const result = await waitForAsyncOperation(queued, (message, job) => {
        state.bulkPriceProgress = {
          ...state.bulkPriceProgress,
          status: job?.status || "running",
          message: message || state.bulkPriceProgress.message,
          completed: Number(job?.completed || 0),
          total: Number(job?.total || selected.length),
          percent: Number(job?.percent || 0),
        };
        renderBulkPriceProgress();
      });
      const updatedIds = new Set((result.results || []).filter((row) => row.status === "updated").map((row) => row.item_id));
      if (deleting) state.data.catalog = state.data.catalog.filter((item) => !updatedIds.has(item.id));
      else state.data.catalog = state.data.catalog.map((item) => updatedIds.has(item.id) ? { ...item, local_pick_up: activating } : item);
      updatedIds.forEach((itemId) => state.adsSelectedIds.delete(itemId));
      state.bulkPriceProgress = {
        status: "completed",
        operation: state.bulkPriceProgress.operation,
        message: result.failed ? "Alguns anúncios precisam de nova tentativa." : deleting ? "Anúncios excluídos definitivamente."
          : result.confirmed === result.updated ? "Retirada pessoal atualizada e confirmada pelo Mercado Livre."
          : `Retirada pessoal enviada: ${result.confirmed || 0} de ${result.updated || 0} já confirmados; o Mercado Livre ainda está aplicando os demais.`,
        completed: (result.results || []).length,
        total: (result.results || []).length,
        percent: 100,
        failed: Number(result.failed || 0),
        results: result.results || [],
      };
      showToast(`${result.updated || 0} anúncio(s) ${deleting ? "excluídos" : "atualizados"}.`, result.failed ? "error" : "success");
      renderAds();
    } catch (error) {
      state.bulkPriceProgress = { ...state.bulkPriceProgress, status: "error", message: error.message || "A operação não foi concluída." };
      renderBulkPriceProgress();
      showToast(error.message || "A operação não foi concluída.", "error");
    } finally {
      bulkActionButton.disabled = state.adsSelectedIds.size === 0;
    }
    return;
  }
  const availabilityButton = event.target.closest("[data-apply-bulk-availability]");
  if (availabilityButton) {
    const root = availabilityButton.closest("#ads-bulk-price");
    const input = root.querySelector("[data-bulk-availability-value]");
    const rawValue = String(input?.value ?? "").trim();
    const days = Number(rawValue);
    if (rawValue === "" || !Number.isInteger(days) || days < 0 || days > 45) {
      showToast("Informe um prazo inteiro entre 0 e 45 dias.", "error");
      return;
    }
    availabilityButton.disabled = true;
    const original = availabilityButton.textContent;
    state.bulkPriceProgress = {
      status: "running", operation: "availability",
      message: "Adicionando alterações de disponibilidade à fila prioritária...",
      completed: 0, total: state.adsSelectedIds.size, percent: 0, results: [],
    };
    renderBulkPriceProgress();
    try {
      const queued = await api("/api/meli/items/bulk-availability", {
        method: "POST",
        body: JSON.stringify({ item_ids: [...state.adsSelectedIds], manufacturing_time: days }),
      });
      const result = await waitForAsyncOperation(queued, (message, job) => {
        availabilityButton.textContent = message || "Atualizando prazo...";
        state.bulkPriceProgress = {
          ...state.bulkPriceProgress, status: job?.status || "running",
          message: message || "Atualizando disponibilidade...",
          completed: Number(job?.completed || 0), total: Number(job?.total || state.adsSelectedIds.size),
          percent: Number(job?.percent || 0),
        };
        renderBulkPriceProgress();
      });
      const updates = new Map((result.results || []).filter((row) => row.status === "updated").map((row) => [row.item_id, Number(row.manufacturing_time || 0)]));
      state.data.catalog = state.data.catalog.map((item) => updates.has(item.id)
        ? { ...item, manufacturing_time: updates.get(item.id), item_data_checked_at: new Date().toISOString(), updated_at: new Date().toISOString() }
        : item);
      updates.forEach((_, itemId) => state.adsSelectedIds.delete(itemId));
      state.bulkPriceProgress = {
        status: "completed", operation: "availability",
        message: result.failed ? "Confira os anúncios que precisam de nova tentativa." : "Disponibilidade confirmada pelo Mercado Livre.",
        completed: (result.results || []).length, total: (result.results || []).length, percent: 100,
        updated: Number(result.updated || 0), failed: Number(result.failed || 0), results: result.results || [],
      };
      showToast(`${result.updated || 0} anúncio(s) atualizado(s)${result.failed ? `; ${result.failed} falharam` : ""}.`, result.failed ? "error" : "success");
      renderAds();
    } catch (error) {
      state.bulkPriceProgress = { ...state.bulkPriceProgress, status: "error", message: error.message || "Não foi possível atualizar a disponibilidade." };
      renderBulkPriceProgress();
      showToast(error.message || "Não foi possível atualizar a disponibilidade em lote.", "error");
    } finally {
      availabilityButton.disabled = state.adsSelectedIds.size === 0;
      availabilityButton.textContent = original;
    }
    return;
  }
  const button = event.target.closest("[data-apply-bulk-price]");
  if (!button) return;
  const root = button.closest("#ads-bulk-price");
  const mode = root.querySelector("[data-bulk-price-mode]")?.value || "fixed";
  const value = Number(root.querySelector("[data-bulk-price-value]")?.value || 0);
  if (!Number.isFinite(value) || value <= 0) {
    showToast("Informe um valor maior que zero.", "error");
    return;
  }
  button.disabled = true;
  const original = button.textContent;
  state.bulkPriceProgress = {
    status: "running",
    message: "Adicionando alterações à fila prioritária...",
    completed: 0,
    total: state.adsSelectedIds.size,
    percent: 0,
    results: [],
  };
  renderBulkPriceProgress();
  try {
    const queued = await api("/api/meli/items/bulk-price", {
      method: "POST",
      body: JSON.stringify({ item_ids: [...state.adsSelectedIds], mode, value }),
    });
    const result = await waitForAsyncOperation(queued, (message, job) => {
      button.textContent = message || "Atualizando preços...";
      state.bulkPriceProgress = {
        ...state.bulkPriceProgress,
        status: job?.status || "running",
        message: message || "Atualizando preços...",
        completed: Number(job?.completed || 0),
        total: Number(job?.total || state.adsSelectedIds.size),
        percent: Number(job?.percent || 0),
      };
      renderBulkPriceProgress();
    });
    const updates = new Map((result.results || []).filter((row) => row.status === "updated" && row.price != null && Number.isFinite(Number(row.price))).map((row) => [row.item_id, Number(row.price)]));
    state.data.catalog = state.data.catalog.map((item) => updates.has(item.id)
      ? { ...item, price: updates.get(item.id), price_source: "manual_update", sale_price_checked_at: "", sale_fee_status: "pending", sale_fee_updated_at: "", sale_fee_basis: "", item_data_checked_at: new Date().toISOString() }
      : item);
    updates.forEach((_, itemId) => state.adsSelectedIds.delete(itemId));
    resetBulkPriceControls(root);
    state.bulkPriceProgress = {
      status: "completed",
      message: result.failed ? "Confira os anúncios que precisam de nova tentativa." : "Todos os preços foram atualizados no Mercado Livre.",
      completed: Number(result.updated || 0) + Number(result.failed || 0),
      total: (result.results || []).length,
      percent: 100,
      updated: Number(result.updated || 0),
      failed: Number(result.failed || 0),
      results: result.results || [],
    };
    showToast(`${result.updated || 0} preço(s) alterado(s)${result.failed ? `; ${result.failed} falharam` : ""}.`, result.failed ? "error" : "success");
    renderAds();
  } catch (error) {
    resetBulkPriceControls(root);
    state.bulkPriceProgress = {
      ...state.bulkPriceProgress,
      status: "error",
      message: error.message || "Não foi possível concluir a alteração.",
    };
    renderBulkPriceProgress();
    showToast(error.message || "Não foi possível alterar os preços selecionados.", "error");
  } finally {
    button.disabled = state.adsSelectedIds.size === 0;
    button.textContent = original;
  }
});

document.querySelector("#ads-list")?.addEventListener("submit", async (event) => {
  const form = event.target.closest("[data-description-form]");
  if (!form) return;
  event.preventDefault();
  const itemId = form.dataset.descriptionForm;
  const description = form.querySelector("[data-description-text]")?.value || "";
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const queued = await api("/api/meli/item/description", {
      method: "POST",
      body: JSON.stringify({ action: "update", item_id: itemId, account_id: form.dataset.accountId, description }),
    });
    await waitForAsyncOperation(queued, (message) => {
      button.textContent = message || "Salvando descrição...";
    });
    state.itemDescriptions[itemId] = { loading: false, loaded: true, value: description };
    showToast("Descrição alterada com sucesso.", "success");
  } catch (error) {
    showToast(error.message || "Não foi possível alterar a descrição.", "error");
  } finally {
    button.disabled = false;
    button.textContent = "Salvar descrição";
  }
});

document.querySelector("#catalog-list").addEventListener("click", async (event) => {
  const calculator = event.target.closest("[data-catalog-profit-calculator]");
  if (calculator) {
    const item = state.data.catalog.find((row) => row.id === calculator.dataset.catalogProfitCalculator);
    if (item) openProfitCalculator(item, "catalog");
    return;
  }
  const win = event.target.closest("[data-win-catalog]");
  const price = event.target.closest("[data-save-catalog-price]");
  if (!win && !price) return;
  const id = (win || price).dataset.winCatalog || (win || price).dataset.saveCatalogPrice;
  const item = state.data.catalog.find((row) => row.id === id);
  try {
    let result;
    if (win) {
      result = await runManualItemOperation(
        "/api/meli/item/win_catalog",
        { item_id: id },
        win,
        "Ajustando...",
      );
      showToast("Preço ajustado para tentar ganhar o catálogo.");
    } else {
      const input = document.querySelector(`[data-catalog-price-input="${id}"]`);
      const value = Number(input?.value);
      if (!Number.isFinite(value) || value <= 0) {
        alert("Informe um preço válido para atualizar o anúncio.");
        return;
      }
      result = await runManualItemOperation(
        "/api/meli/item/update",
        { item_id: id, account_id: item.account_id, price: value },
        price,
        "Salvando...",
      );
      showToast("Preço do anúncio alterado com sucesso.");
    }
    mergeCatalogItem(result?.item);
    renderCatalog();
  } catch (error) {
    showToast(error.message || "Não foi possível atualizar o anúncio.", "error");
    alert(error.message || "Não foi possível atualizar o anúncio.");
  }
});

document.querySelector("#ads-list")?.addEventListener("click", async (event) => {
  const load = event.target.closest("[data-load-pictures]");
  if (load) {
    event.preventDefault();
    const itemId = load.dataset.loadPictures;
    if (state.openPictures.has(itemId)) state.openPictures.delete(itemId);
    else state.openPictures.add(itemId);
    const cached = state.itemPictures[itemId];
    refreshAdPictureEditor(itemId);
    if (cached?.loaded || cached?.loading || !state.openPictures.has(itemId)) return;
    state.itemPictures[itemId] = { loading: true, loaded: false, pictures: [], error: "" };
    refreshAdPictureEditor(itemId);
    try {
      const queued = await api("/api/meli/item/pictures", {
        method: "POST",
        body: JSON.stringify({ action: "read", item_id: itemId, account_id: load.dataset.accountId }),
      });
      const result = await waitForAsyncOperation(queued);
      state.itemPictures[itemId] = {
        loading: false,
        loaded: true,
        pictures: result.pictures || [],
        error: "",
      };
    } catch (error) {
      state.itemPictures[itemId] = {
        loading: false,
        loaded: false,
        pictures: [],
        error: error.message || "Não foi possível carregar as fotos oficiais.",
      };
      showToast(state.itemPictures[itemId].error, "error");
    }
    refreshAdPictureEditor(itemId);
    return;
  }

  const move = event.target.closest("[data-picture-move]");
  const remove = event.target.closest("[data-picture-remove]");
  if (move || remove) {
    const control = move || remove;
    const itemId = control.dataset.itemId;
    const index = Number(control.dataset.index);
    const cached = state.itemPictures[itemId];
    if (!cached?.pictures?.[index]) return;
    if (remove) cached.pictures.splice(index, 1);
    else {
      const target = move.dataset.pictureMove === "up" ? index - 1 : index + 1;
      if (target < 0 || target >= cached.pictures.length) return;
      [cached.pictures[index], cached.pictures[target]] = [cached.pictures[target], cached.pictures[index]];
    }
    refreshAdPictureEditor(itemId);
    return;
  }

  const save = event.target.closest("[data-save-pictures]");
  if (!save) return;
  const itemId = save.dataset.itemId;
  const cached = state.itemPictures[itemId];
  if (!cached?.loaded || cached.loading) return;
  if (!cached.pictures.length) {
    showToast("O anúncio precisa manter pelo menos uma foto.", "error");
    return;
  }
  save.disabled = true;
  const original = save.textContent;
  try {
    const queued = await api("/api/meli/item/pictures", {
      method: "POST",
      body: JSON.stringify({
        action: "save",
        item_id: itemId,
        account_id: save.dataset.accountId,
        scope: save.dataset.savePictures,
        pictures: pictureSaveReferences(cached.pictures),
      }),
    });
    const result = await waitForAsyncOperation(queued, (message) => { save.textContent = message || "Salvando fotos..."; });
    cached.pictures = result.pictures || cached.pictures;
    mergeCatalogItem(result.item);
    const updated = (result.propagated || []).filter((row) => row.status === "updated").length;
    const failed = (result.propagated || []).filter((row) => row.status === "error").length;
    showToast(
      updated || failed
        ? `Fotos salvas; ${updated} anúncio(s) do SKU atualizados${failed ? ` e ${failed} falharam` : ""}.`
        : "Fotos salvas no Mercado Livre.",
      failed ? "error" : "success",
    );
  } catch (error) {
    cached.error = error.message || "Não foi possível salvar as fotos.";
    showToast(cached.error, "error");
  } finally {
    save.disabled = false;
    save.textContent = original;
    refreshAdPictureEditor(itemId);
  }
});

document.querySelector("#ads-list").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-edit-ad-title], [data-save-ad], [data-pause-ad], [data-activate-ad], [data-remove-flex], [data-activate-flex], [data-remove-pickup], [data-activate-pickup], [data-delete-ad]");
  if (!button) return;
  const id = button.dataset.editAdTitle || button.dataset.saveAd || button.dataset.pauseAd || button.dataset.activateAd || button.dataset.removeFlex || button.dataset.activateFlex || button.dataset.removePickup || button.dataset.activatePickup || button.dataset.deleteAd;
  const item = state.data.catalog.find((row) => row.id === id);
  if (button.dataset.editAdTitle) {
    const edit = adTitleEditState(item);
    if (!edit.allowed) {
      showToast(edit.reason, "error");
      return;
    }
    const title = window.prompt("Novo título oficial do anúncio:", item.title || "");
    if (title === null || title.trim() === (item.title || "").trim()) return;
    if (!title.trim()) {
      showToast("Informe um título para o anúncio.", "error");
      return;
    }
    try {
      const result = await runManualItemOperation(
        "/api/meli/item/update",
        { item_id: id, account_id: item.account_id, title: title.trim() },
        button,
        "Alterando título...",
      );
      mergeCatalogItem(result?.item);
      showToast("Título oficial atualizado no Mercado Livre.", "success");
      renderAds();
    } catch (error) {
      showToast(error.message || "Não foi possível alterar o título.", "error");
    }
    return;
  }
  if (button.dataset.deleteAd) {
    if (!window.confirm(`Excluir definitivamente o anúncio ${id} do Mercado Livre? Esta ação não pode ser desfeita.`)) return;
    try {
      await runManualItemOperation(
        "/api/meli/item/delete",
        { item_id: id, account_id: item.account_id },
        button,
        "Excluindo...",
      );
      state.data.catalog = state.data.catalog.filter((row) => row.id !== id);
      state.adsSelectedIds.delete(id);
      showToast("Anúncio excluído definitivamente do Mercado Livre.", "success");
      renderAds();
    } catch (error) {
      showToast(error.message || "Não foi possível excluir o anúncio.", "error");
    }
    return;
  }
  if (button.dataset.removePickup || button.dataset.activatePickup) {
    const activate = Boolean(button.dataset.activatePickup);
    try {
      const result = await runManualItemOperation(
        activate ? "/api/meli/item/activate_pickup" : "/api/meli/item/remove_pickup",
        { item_id: id, account_id: item.account_id },
        button,
        activate ? "Ativando..." : "Desativando...",
      );
      mergeCatalogItem(result?.item);
      showToast(result?.message || `Retirada pessoal ${activate ? "ativada" : "desativada"}.`, "success");
      renderAds();
    } catch (error) {
      showToast(error.message || "Não foi possível alterar a retirada pessoal.", "error");
    }
    return;
  }
  if (button.dataset.removeFlex) {
    try {
      const result = await runManualItemOperation(
        "/api/meli/item/remove_flex",
        { item_id: id, account_id: item.account_id },
        button,
        "Desativando...",
      );
      mergeCatalogItem(result?.item);
      showToast("Mercado Envios Flex desativado com sucesso.");
      renderAds();
    } catch (error) {
      showToast(error.message || "Não foi possível remover o anúncio do Mercado Envios Flex.", "error");
      alert(error.message || "Não foi possível remover o anúncio do Mercado Envios Flex.");
    }
    return;
  }
  if (button.dataset.activateFlex) {
    try {
      const result = await runManualItemOperation(
        "/api/meli/item/activate_flex",
        { item_id: id, account_id: item.account_id },
        button,
        "Ativando...",
      );
      mergeCatalogItem(result?.item);
      showToast("Mercado Envios Flex ativado com sucesso.");
      renderAds();
    } catch (error) {
      showToast(error.message || "Não foi possível ativar o anúncio no Mercado Envios Flex.", "error");
      alert(error.message || "Não foi possível ativar o anúncio no Mercado Envios Flex.");
    }
    return;
  }
  const payload = { item_id: id, account_id: item.account_id };
  if (button.dataset.saveAd) {
    const priceInput = document.querySelector(`[data-price-input="${id}"]`);
    if (Number(priceInput?.value || 0) !== Number(priceInput?.dataset.originalValue || 0)) {
      payload.price = Number(priceInput.value);
    }
    const stockInput = document.querySelector(`[data-stock-input="${id}"]`);
    if (Number(stockInput?.value || 0) !== Number(stockInput?.dataset.originalValue || 0)) {
      payload.available_quantity = Number(stockInput.value);
    }
    const listPriceInput = document.querySelector(`[data-list-price-input="${id}"]`);
    if ((listPriceInput?.value || "").trim() !== (listPriceInput?.dataset.originalValue || "").trim()) {
      if ((listPriceInput?.value || "").trim()) payload.list_price = Number(listPriceInput.value);
      else payload.clear_list_price = true;
    }
    const packageInputs = [
      ["package_weight", `[data-weight-input="${id}"]`, "kg"],
      ["package_height", `[data-height-input="${id}"]`, "cm"],
      ["package_width", `[data-width-input="${id}"]`, "cm"],
      ["package_length", `[data-length-input="${id}"]`, "cm"],
    ];
    for (const [field, selector, unit] of packageInputs) {
      const input = document.querySelector(selector);
      if ((input?.value || "").trim().replace(",", ".") !== (input?.dataset.originalValue || "").trim().replace(",", ".")) {
        payload[field] = withUnit(input?.value || "", unit);
      }
    }
    const gtinInput = document.querySelector(`[data-gtin-input="${id}"]`);
    if ((gtinInput?.value || "").trim() !== (gtinInput?.dataset.originalGtin || "").trim()) {
      payload.gtin = (gtinInput?.value || "").trim();
    }
    const manufacturingInput = document.querySelector(`[data-manufacturing-time-input="${id}"]`);
    if (Number(manufacturingInput?.value || 0) !== Number(manufacturingInput?.dataset.originalValue || 0)) {
      payload.manufacturing_time = Number(manufacturingInput?.value || 0);
    }
    const packageModeInput = document.querySelector(`[data-package-mode-input="${id}"]`);
    if ((packageModeInput?.value || "factory") !== (packageModeInput?.dataset.originalValue || "factory")) {
      payload.package_mode = packageModeInput.value;
    }
  }
  if (button.dataset.pauseAd) payload.status_action = "pause";
  if (button.dataset.activateAd) payload.status_action = "activate";
  try {
    const result = await runManualItemOperation(
      "/api/meli/item/update",
      payload,
      button,
      button.dataset.pauseAd ? "Pausando..." : button.dataset.activateAd ? "Ativando..." : "Salvando...",
    );
    mergeCatalogItem(result?.item);
    (result?.updated_items || []).forEach(mergeCatalogItem);
    if (button.dataset.pauseAd) showToast("Anúncio pausado com sucesso.");
    else if (button.dataset.activateAd) showToast("Anúncio ativado com sucesso.");
    else {
      const propagated = result?.propagated_sku_updates || result?.propagated_dimensions || [];
      const updated = propagated.filter((row) => row.status === "updated").length;
      const failed = propagated.filter((row) => row.status === "error").length;
      const propagatedLabel = result?.propagated_label || "Dados do SKU";
      showToast(
        updated || failed
          ? `Anúncio atualizado. ${propagatedLabel} aplicados em mais ${updated} anúncio(s) do mesmo SKU${failed ? `; ${failed} não aceitaram a alteração` : ""}.`
          : "Anúncio atualizado com sucesso.",
        failed ? "error" : "success",
      );
    }
    renderAds();
  } catch (error) {
    showToast(error.message || "Não foi possível atualizar o anúncio.", "error");
    alert(error.message || "Não foi possível atualizar o anúncio.");
  }
});

function openPriceScheduleDialog(item) {
  const existing = scheduleForItem(item);
  document.querySelector("#price-schedule-dialog")?.remove();
  const today = localDateValue(new Date());
  const dialog = document.createElement("dialog");
  dialog.id = "price-schedule-dialog";
  dialog.className = "price-schedule-dialog";
  dialog.innerHTML = `
    <form method="dialog" class="price-schedule-card">
      <div class="stock-calculator-heading">
        <div><small>Preço temporário automático</small><h3>Agendar preço</h3><p>${escapeText(item.title)}</p></div>
        <button class="icon-button" type="button" data-close-price-schedule aria-label="Fechar">×</button>
      </div>
      <div class="schedule-price-baseline">
        <span><small>Preço padrão preservado</small><strong>${money.format(existing?.base_price ?? item.price ?? 0)}</strong></span>
        <span><small>Conta</small><strong>${escapeText(item.account)}</strong></span>
        <span><small>SKU</small><strong>${escapeText(item.sku || "-")}</strong></span>
      </div>
      <div class="price-schedule-fields">
        <label>Preço agendado <span class="money-field"><input name="scheduled_price" type="number" min="0.01" step="0.01" required value="${escapeAttr(existing?.scheduled_price ?? item.price ?? "")}" /></span></label>
        <label>Recorrência
          <select name="mode"><option value="once">Data específica</option><option value="weekly">Dias da semana</option></select>
        </label>
        <label data-schedule-date>Data de início <input name="start_date" type="date" value="${escapeAttr(existing?.start_date || today)}" /></label>
        <label data-schedule-date>Data final <input name="end_date" type="date" value="${escapeAttr(existing?.end_date || "")}" /></label>
        <label>Ativar às <input name="start_time" type="time" required value="${escapeAttr(existing?.start_time || "19:00")}" /></label>
        <label>Restaurar às <input name="end_time" type="time" required value="${escapeAttr(existing?.end_time || "05:00")}" /></label>
      </div>
      <fieldset class="schedule-weekdays" data-schedule-weekdays hidden>
        <legend>Dias em que o preço temporário começa</legend>
        ${["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((label, index) => `<label><input type="checkbox" name="weekday" value="${index}" ${(existing?.weekdays || []).includes(index) ? "checked" : ""} /><span>${label}</span></label>`).join("")}
      </fieldset>
      <div class="notice">Se o horário final for menor que o inicial, a restauração ocorre no dia seguinte. O servidor mantém o agendamento e tenta novamente caso a API esteja temporariamente indisponível.</div>
      <button class="primary" type="submit" value="save">Salvar agendamento</button>
    </form>`;
  document.body.appendChild(dialog);
  const form = dialog.querySelector("form");
  form.elements.mode.value = existing?.mode || "once";
  const toggleFields = () => {
    const weekly = form.elements.mode.value === "weekly";
    form.querySelectorAll("[data-schedule-date]").forEach((node) => { node.hidden = weekly; });
    form.querySelector("[data-schedule-weekdays]").hidden = !weekly;
  };
  form.elements.mode.addEventListener("change", toggleFields);
  toggleFields();
  dialog.querySelector("[data-close-price-schedule]").addEventListener("click", () => dialog.close());
  form.addEventListener("submit", async (event) => {
    if (event.submitter?.value !== "save") return;
    event.preventDefault();
    const button = event.submitter;
    button.disabled = true;
    button.textContent = "Salvando...";
    try {
      const result = await api("/api/price-schedules/save", {
        method: "POST",
        body: JSON.stringify({
          item_id: item.id,
          account_id: item.account_id,
          scheduled_price: form.elements.scheduled_price.value,
          mode: form.elements.mode.value,
          start_date: form.elements.start_date.value,
          end_date: form.elements.end_date.value,
          start_time: form.elements.start_time.value,
          end_time: form.elements.end_time.value,
          weekdays: [...form.querySelectorAll('[name="weekday"]:checked')].map((input) => Number(input.value)),
        }),
      });
      state.data.price_schedules = result.price_schedules || [];
      showToast("Agendamento salvo com sucesso.", "success");
      dialog.close();
      renderAds();
    } catch (error) {
      showToast(error.message || "Não foi possível salvar o agendamento.", "error");
      button.disabled = false;
      button.textContent = "Salvar agendamento";
    }
  });
  dialog.addEventListener("close", () => dialog.remove());
  dialog.showModal();
}

document.querySelector("#ads-list")?.addEventListener("click", async (event) => {
  const calculatorButton = event.target.closest("[data-profit-calculator]");
  if (calculatorButton) {
    const item = state.data.catalog.find((row) => row.id === calculatorButton.dataset.profitCalculator);
    if (item) openProfitCalculator(item);
    return;
  }
  const scheduleButton = event.target.closest("[data-schedule-price]");
  if (scheduleButton) {
    const item = state.data.catalog.find((row) => row.id === scheduleButton.dataset.schedulePrice);
    if (item) openPriceScheduleDialog(item);
    return;
  }
  const stateButton = event.target.closest("[data-schedule-state], [data-delete-schedule]");
  if (!stateButton) return;
  const id = stateButton.dataset.scheduleState || stateButton.dataset.deleteSchedule;
  stateButton.disabled = true;
  try {
    const result = await api("/api/price-schedules/state", {
      method: "POST",
      body: JSON.stringify({ id, action: stateButton.dataset.deleteSchedule ? "delete" : "toggle" }),
    });
    state.data.price_schedules = result.price_schedules || [];
    showToast(stateButton.dataset.deleteSchedule ? "Agendamento excluído." : "Agendamento atualizado.", "success");
    renderAds();
  } catch (error) {
    showToast(error.message || "Não foi possível atualizar o agendamento.", "error");
    stateButton.disabled = false;
  }
});

function withUnit(value, unit) {
  const normalized = String(value || "").trim();
  return normalized ? `${normalized} ${unit}` : "";
}

document.querySelector("#alerts-list").addEventListener("click", async (event) => {
  const button = event.target.closest("[data-alert]");
  if (!button) return;
  const result = await api("/api/alerts/read", {
    method: "POST",
    body: JSON.stringify({ id: button.dataset.alert }),
  });
  state.data.alerts = result.alerts;
  showToast("Alerta marcado como lido.");
  render();
});

document.querySelector("#accounts-list").addEventListener("click", async (event) => {
  const unlinkButton = event.target.closest("[data-unlink-account]");
  if (unlinkButton) {
    const name = unlinkButton.dataset.accountName || "esta conta";
    if (!confirm(`Desvincular ${name} do CompeTIDOR? Os tokens locais e dados importados dessa conta serão removidos.`)) return;
    unlinkButton.disabled = true;
    unlinkButton.textContent = "Desvinculando...";
    const feedback = document.querySelector("#account-feedback");
    if (feedback) {
      feedback.dataset.locked = "1";
      feedback.innerHTML = "";
    }
    try {
      const result = await api("/api/meli/unlink", {
        method: "POST",
        body: JSON.stringify({ account_id: unlinkButton.dataset.unlinkAccount }),
      });
      await load();
      if (feedback) {
        feedback.dataset.locked = "1";
        feedback.innerHTML = `<div class="notice"><strong>Conta desvinculada</strong><p>${result.account.nickname} foi removida do CompeTIDOR local. Para revogar totalmente o acesso, remova também o aplicativo nas configurações da sua conta Mercado Livre.</p></div>`;
      }
      showToast("Conta desvinculada com sucesso.");
    } catch (error) {
      showToast(error.message || "Não foi possível desvincular a conta.", "error");
      alert(error.message || "Não foi possível desvincular a conta.");
      unlinkButton.disabled = false;
      unlinkButton.textContent = "Desvincular";
    }
    return;
  }

  const button = event.target.closest("[data-sync-account]");
  if (!button) return;
  const feedback = document.querySelector("#account-feedback");
  if (feedback) {
    feedback.dataset.locked = "1";
    feedback.innerHTML = "";
  }
  button.disabled = true;
  button.textContent = "Sincronizando...";
  try {
    const result = await api("/api/meli/sync", {
      method: "POST",
      body: JSON.stringify({ account_id: button.dataset.syncAccount, limit: "all" }),
    });
    await load();
    showToast(result.queued ? "Sincronização iniciada em segundo plano." : "Anúncios sincronizados com sucesso.");
    if (!result.queued) location.hash = "#/catalogo";
  } catch (error) {
    showToast(error.message || "Não foi possível sincronizar a conta.", "error");
    if (feedback) {
      feedback.innerHTML = `<div class="notice danger-notice"><strong>Sincronização bloqueada pelo Mercado Livre</strong><p>${error.message || "Não foi possível sincronizar a conta."}</p><p>Depois de habilitar as permissões de anúncios/vendas no painel de desenvolvedores, refaça o login OAuth desta conta.</p></div>`;
    }
    button.disabled = false;
    button.textContent = "Sincronizar anúncios";
  }
});

document.querySelector('select[name="source"]').addEventListener("change", () => {
  state.cloneSelectedIds.clear();
  state.copyPage = 1;
  renderCopyItems();
});

document.querySelector("#copy-items-list").addEventListener("change", (event) => {
  const input = event.target.closest('input[name="item_id"]');
  if (!input) return;
  state.cloneSelectedIds.clear();
  if (input.checked) state.cloneSelectedIds.add(input.value);
  if (input.checked) fillCloneFieldsFromItem(input.value);
  renderCopyItems();
});

async function fillCloneFieldsFromItem(itemId) {
  const item = state.data.catalog.find((row) => row.id === itemId);
  if (!item) return;
  const form = document.querySelector("#clone-form");
  state.cloneTouchedFields = new Set();
  form.elements.title_override.value = (item.title || "").slice(0, 60);
  updateCloneTitleCounter();
  form.elements.price_override.value = item.price || "";
  form.elements.stock_override.value = item.stock || "";
  form.elements.listing_type_override.value = item.listing_type_id || "";
  if (form.elements.classic_price && !form.elements.classic_price.value) form.elements.classic_price.value = item.price || "";
  if (form.elements.premium_price && !form.elements.premium_price.value) form.elements.premium_price.value = item.price || "";
  form.elements.sku_suffix.value = item.sku && item.sku !== "-" ? item.sku : "";
  form.elements.gtin_override.value = item.gtin || "";
  form.elements.description_override.value = state.itemDescriptions[itemId]?.value || "";
  const submit = form.querySelector('button[type="submit"]');
  const cached = state.cloneSourceCache[itemId];
  const requestToken = ++state.cloneSourceRequestToken;
  if (cached && Date.now() - Number(cached._cachedAt || 0) < 5 * 60 * 1000) {
    applyCloneSourceToForm(cached, item, form);
    return;
  }
  state.cloneSourceLoading = true;
  if (submit) {
    submit.disabled = true;
    submit.textContent = "Carregando dados oficiais...";
  }
  try {
    const queued = await api("/api/meli/item/clone-source", {
      method: "POST",
      body: JSON.stringify({ item_id: item.id, account_id: item.account_id }),
    });
    const result = await waitForAsyncOperation(queued, (message) => {
      if (submit) submit.textContent = message.includes("fila") ? "Aguardando consulta..." : "Carregando dados oficiais...";
    });
    state.cloneSourceCache[itemId] = { ...result, _cachedAt: Date.now() };
    if (requestToken === state.cloneSourceRequestToken) applyCloneSourceToForm(result, item, form);
  } catch (error) {
    if (requestToken === state.cloneSourceRequestToken) showToast(error.message || "Não foi possível carregar todos os dados oficiais do anúncio.", "error");
  } finally {
    if (requestToken === state.cloneSourceRequestToken) {
      state.cloneSourceLoading = false;
      if (submit) {
        submit.disabled = false;
        submit.textContent = "Preparar cópia";
      }
    }
  }
}

function applyCloneSourceToForm(result, item, form) {
  // The official data can arrive after the user already typed a new title,
  // price, etc. Never overwrite a field the user edited for this listing.
  const touched = state.cloneTouchedFields || new Set();
  const set = (name, value) => { if (!touched.has(name) && form.elements[name]) form.elements[name].value = value; };
  set("title_override", (result.title || item.title || "").slice(0, 60));
  set("price_override", result.price ?? item.price ?? "");
  set("stock_override", result.stock ?? item.stock ?? "");
  set("listing_type_override", result.listing_type_id || item.listing_type_id || "");
  set("sku_suffix", result.sku || (item.sku !== "-" ? item.sku : "") || "");
  set("gtin_override", result.gtin || item.gtin || "");
  set("description_override", result.description || state.itemDescriptions[item.id]?.value || "");
  const gtinHint = document.querySelector("#clone-gtin-hint");
  if (gtinHint) {
    gtinHint.textContent = result.variation_count > 1
      ? `Este anúncio possui ${result.variation_count} variações. Use um código por variação separado por vírgula.`
      : (result.gtin || item.gtin)
        ? "Código carregado do anúncio oficial de origem."
        : "O anúncio de origem não retornou código universal; informe se a categoria exigir.";
  }
  updateCloneTitleCounter();
}

function updateCloneTitleCounter() {
  const input = document.querySelector('[name="title_override"]');
  const counter = document.querySelector("#clone-title-counter");
  if (!input || !counter) return;
  counter.textContent = `${input.value.length}/60`;
  counter.classList.toggle("limit", input.value.length >= 55);
}

document.querySelector('[name="title_override"]')?.addEventListener("input", updateCloneTitleCounter);
document.querySelector("#clone-form")?.addEventListener("input", (event) => {
  if (event.target?.name) (state.cloneTouchedFields ||= new Set()).add(event.target.name);
});

document.querySelector('#product-publish-form [name="title"]')?.addEventListener("input", updatePublisherTitleCounter);

function resetAssistedPublisher() {
  state.productImportRequestToken += 1;
  state.productDraft = null;
  state.productPublicationId = "";
  state.productUploadedPictures = [];
  state.productPictureRows = null;
  state.productImportLoading = false;
  state.productPublishing = false;
  document.querySelector("#product-import-form")?.reset();
  document.querySelector("#product-publish-form")?.reset();
  const importButton = document.querySelector('#product-import-form button[type="submit"]');
  if (importButton) { importButton.disabled = false; importButton.textContent = "Importar e preparar"; }
  const publishButton = document.querySelector('#product-publish-form button[type="submit"]');
  if (publishButton) { publishButton.disabled = false; publishButton.textContent = "Publicar anúncios"; }
  for (const selector of ["#publisher-pictures", "#publisher-attributes", "#publisher-accounts", "#publisher-results"]) {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = "";
  }
  const validation = document.querySelector("#publisher-validation");
  if (validation) {
    validation.hidden = true;
    validation.className = "publisher-validation";
    validation.innerHTML = "";
  }
  const progress = document.querySelector("#product-import-progress");
  if (progress) {
    progress.hidden = true;
    const bar = progress.querySelector("span");
    const text = progress.querySelector("small");
    if (bar) bar.style.width = "0%";
    if (text) text.textContent = "";
  }
  const publishForm = document.querySelector("#product-publish-form");
  if (publishForm) publishForm.hidden = true;
  const empty = document.querySelector("#product-draft-empty");
  if (empty) empty.hidden = false;
  const sourceThumb = document.querySelector("#publisher-source-thumb");
  if (sourceThumb) { sourceThumb.removeAttribute("src"); sourceThumb.hidden = true; }
  const sourceTitle = document.querySelector("#publisher-source-title");
  if (sourceTitle) sourceTitle.textContent = "";
  const sourceLink = document.querySelector("#publisher-source-link");
  if (sourceLink) sourceLink.href = "#";
  const upload = document.querySelector("#publisher-picture-upload");
  if (upload) upload.value = "";
  renderAssistedPublisher();
  const urlInput = document.querySelector('#product-import-form [name="url"]');
  urlInput?.focus();
}

// Delegation keeps the reset reliable even if this panel is re-rendered.
document.addEventListener("click", (event) => {
  if (!event.target.closest("#publisher-clear-all")) return;
  if (state.productPublishing) {
    showToast("Aguarde a publicação em andamento terminar antes de limpar o cadastro.", "error");
    return;
  }
  resetAssistedPublisher();
  showToast("Cadastro limpo. Você já pode importar outro produto.");
});

document.querySelector('#product-publish-form [name="category_id"]')?.addEventListener("change", async (event) => {
  if (!state.productDraft) return;
  const select = event.currentTarget;
  select.disabled = true;
  try {
    const result = await api("/api/products/category", {
      method: "POST",
      body: JSON.stringify({ category_id: select.value, product: state.productDraft }),
    });
    state.productDraft.category_id = result.category_id;
    state.productDraft.attributes = result.attributes || [];
    renderPublisherAttributes(result.attributes || []);
    showToast("Ficha técnica atualizada para a categoria selecionada.");
  } catch (error) {
    showToast(error.message || "Não foi possível carregar a ficha técnica desta categoria.", "error");
  } finally {
    select.disabled = false;
  }
});

document.querySelector("#publisher-category-search")?.addEventListener("click", async (event) => {
  const query = document.querySelector("#publisher-category-query")?.value.trim();
  const select = document.querySelector('#product-publish-form [name="category_id"]');
  if (!query || !select) {
    showToast("Digite o nome da categoria ou um código MLB.", "error");
    return;
  }
  const button = event.currentTarget;
  button.disabled = true;
  button.textContent = "Buscando...";
  try {
    const result = await api("/api/products/category", {
      method: "POST",
      body: JSON.stringify({ query }),
    });
    const suggestions = result.suggestions || [];
    if (!suggestions.length) throw new Error("Nenhuma categoria relacionada foi encontrada.");
    const existing = new Map([...select.options].map((option) => [option.value, option]));
    suggestions.forEach((row) => {
      let option = existing.get(row.category_id);
      if (!option) {
        option = document.createElement("option");
        option.value = row.category_id;
        select.appendChild(option);
      }
      option.textContent = `${row.category_name || row.category_id} · ${row.category_id}`;
      option.dataset.domainId = row.domain_id || "";
    });
    select.value = suggestions[0].category_id;
    select.dispatchEvent(new Event("change", { bubbles: true }));
    showToast(`${suggestions.length} categoria(s) encontrada(s).`);
  } catch (error) {
    showToast(error.message || "Não foi possível pesquisar categorias.", "error");
  } finally {
    button.disabled = false;
    button.textContent = "Buscar outra categoria";
  }
});

document.querySelector("#product-import-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const requestToken = ++state.productImportRequestToken;
  const button = event.currentTarget.querySelector('button[type="submit"]');
  const progress = document.querySelector("#product-import-progress");
  const progressBar = progress?.querySelector("span");
  const progressText = progress?.querySelector("small");
  const values = new FormData(event.currentTarget);
  state.productImportLoading = true;
  renderAssistedPublisher();
  if (progress) progress.hidden = false;
  if (progressBar) progressBar.style.width = "12%";
  if (button) { button.disabled = true; button.textContent = "Lendo produto..."; }
  try {
    const savedPage = values.get("page_html_file");
    if (savedPage?.size > 8000000) throw new Error("A página salva deve ter até 8 MB.");
    const pageHtml = savedPage?.size ? await savedPage.text() : "";
    const queued = await api("/api/products/import", {
      method: "POST",
      body: JSON.stringify({ url: values.get("url"), ...(pageHtml ? { page_html: pageHtml } : {}) }),
    });
    const result = await waitForAsyncOperation(queued, (message, job) => {
      if (requestToken !== state.productImportRequestToken) return;
      if (progressText) progressText.textContent = message || "Consultando dados e categoria.";
      // Use the step the server reports; while queued, keep the bar at its start.
      const percent = job?.status === "queued" ? 3 : Number(job?.percent);
      if (progressBar && Number.isFinite(percent)) progressBar.style.width = `${Math.max(3, Math.min(100, percent))}%`;
    });
    if (requestToken !== state.productImportRequestToken) return;
    if (progressBar) progressBar.style.width = "100%";
    applyAssistedProduct(result.product);
    showToast("Produto importado. Revise os dados antes de publicar.");
  } catch (error) {
    if (requestToken !== state.productImportRequestToken) return;
    showToast(error.message || "Não foi possível importar este produto.", "error");
    document.querySelector("#product-draft-empty").hidden = false;
  } finally {
    if (requestToken !== state.productImportRequestToken) return;
    state.productImportLoading = false;
    if (progress) progress.hidden = true;
    if (button) { button.disabled = false; button.textContent = "Importar e preparar"; }
    renderAssistedPublisher();
  }
});

document.querySelector("#publisher-picture-upload")?.addEventListener("change", async (event) => {
  const selectedAccount = document.querySelector("[data-publisher-account]:checked")?.value;
  if (!selectedAccount) {
    showToast("Selecione primeiro ao menos uma conta para enviar as fotos.", "error");
    event.target.value = "";
    return;
  }
  const files = [...event.target.files];
  for (const file of files) {
    if ((state.productPictureRows || []).filter(p=>p.selected).length >= 12) {
      showToast("O Mercado Livre aceita no máximo 12 fotos por anúncio.", "error");
      break;
    }
    try {
      const status = document.querySelector("#publisher-picture-upload-status");
      if (status) status.textContent = `Enviando ${file.name}...`;
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const { width, height } = await imageDimensions(dataUrl, file.name);
      if (width < 500 || height < 500) throw new Error(`a imagem tem ${width} x ${height} px; o mínimo é 500 x 500 px.`);
      const queued = await api("/api/products/picture", {
        method: "POST",
        body: JSON.stringify({ account_id: selectedAccount, filename: file.name, data_url: dataUrl, width, height }),
      });
      const uploaded = await waitForAsyncOperation(queued);
      if (!state.productPictureRows) renderPublisherPictures();
      state.productUploadedPictures.push({ id: uploaded.id, preview: dataUrl });
      state.productPictureRows.push({id:uploaded.id,preview:dataUrl,selected:true});
      renderPublisherPictures();
    } catch (error) {
      showToast(`${file.name}: ${error.message || "falha no upload"}`, "error");
    }
  }
  event.target.value = "";
});

document.querySelector("#publisher-validate")?.addEventListener("click", async (event) => {
  const form = document.querySelector("#product-publish-form");
  if (!form.reportValidity()) return;
  const button = event.currentTarget;
  const validation = document.querySelector("#publisher-validation");
  button.disabled = true;
  button.textContent = "Validando...";
  try {
    const queued = await api("/api/products/validate", {
      method: "POST",
      body: JSON.stringify(collectAssistedPublication()),
    });
    const result = await waitForAsyncOperation(queued, () => {});
    if (result.pending_fields?.length) {
      applyPublisherPendingFields([result]);
    }
    validation.hidden = false;
    validation.className = `publisher-validation ${result.valid ? "success" : "error"}`;
    validation.innerHTML = `<strong>${result.valid ? "Estrutura aceita" : "Ajuste necessário"}</strong><span>${escapeText(result.message || "")}</span>`;
    showToast(result.message, result.valid ? "success" : "error");
  } catch (error) {
    validation.hidden = false;
    validation.className = "publisher-validation error";
    validation.innerHTML = `<strong>Não foi possível validar</strong><span>${escapeText(error.message || "Erro não identificado")}</span>`;
  } finally {
    button.disabled = false;
    button.textContent = "Validar no Mercado Livre";
  }
});

document.querySelector("#product-publish-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity() || state.productPublishing) return;
  const request = collectAssistedPublication();
  if (!request.account_ids.length) return showToast("Selecione ao menos uma conta.", "error");
  if (!request.variants.length) return showToast("Selecione Clássico, Premium ou ambos.", "error");
  if (!request.publication_modes.length) return showToast("Selecione anúncio tradicional, anúncio de catálogo ou ambos.", "error");
  if (!request.draft.ordered_pictures.length) {
    document.querySelector("#publisher-pictures")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return showToast("Nenhuma foto está marcada. Marque ao menos uma foto em Fotos importadas ou envie uma do computador.", "error");
  }
  const total = request.account_ids.length * request.variants.length * request.publication_modes.length;
  if (!window.confirm(`Publicar ${total} anúncio(s) oficialmente no Mercado Livre?`)) return;
  const button = event.currentTarget.querySelector('button[type="submit"]');
  state.productPublishing = true;
  button.disabled = true;
  button.textContent = "Publicando...";
  document.querySelectorAll("[data-publisher-step]").forEach((step) => step.classList.add("active"));
  try {
    const queued = await api("/api/products/publish", { method: "POST", body: JSON.stringify(request) });
    const result = await waitForAsyncOperation(queued, (message) => { button.textContent = message || "Publicando..."; });
    renderPublisherResults(result);
    const pendingRow = (result.results || []).find((row) => row.pending_fields?.length);
    showToast(
      result.pending ? "Aguardando confirmação do Mercado Livre. Use Conferir publicação para consultar o mesmo envio." : result.requires_review
        ? (pendingRow ? publisherPendingGuidance(pendingRow) : "Confira os avisos e o estado do vínculo nos resultados da publicação.")
        : `${result.created || 0} anúncio(s) criado(s)${result.failed ? `; ${result.failed} falharam` : ""}.`,
      result.failed ? "error" : "success",
    );
    if (state.catalogLoaded) await loadCatalogInBackground(true);
  } catch (error) {
    showToast(error.message || "Não foi possível publicar os anúncios.", "error");
  } finally {
    state.productPublishing = false;
    button.disabled = false;
    button.textContent = "Publicar anúncios";
  }
});

document.querySelector("#clone-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  if (state.cloneSourceLoading) {
    showToast("Aguarde o carregamento dos dados oficiais do anúncio selecionado.", "error");
    return;
  }
  const form = new FormData(event.currentTarget);
  const itemIds = [...state.cloneSelectedIds];
  if (!itemIds.length) {
    alert("Selecione pelo menos um anúncio específico para copiar.");
    return;
  }
  const targets = [...state.cloneTargetIds];
  if (!targets.length) {
    alert("Selecione ao menos uma conta destino.");
    return;
  }
  const officialStoreIds = {};
  for (const id of targets) {
    const discovery = state.cloneStores[id];
    if (!discovery || discovery.loading || discovery.error) {
      showToast('Aguarde ou consulte novamente as lojas oficiais das contas selecionadas.', 'error'); return;
    }
    if (discovery.stores.length) {
      const selected = state.cloneStoreSelections[id] || [];
      if (!selected.length) { showToast('Selecione ao menos uma loja oficial para cada conta de destino.', 'error'); return; }
      officialStoreIds[id] = selected;
    }
  }
  const sourceItem = state.data.catalog.find((item) => item.id === itemIds[0]);
  const variantMap = new Map();
  if (form.get("variant_same")) {
    variantMap.set(sourceItem?.listing_type_id || "", {
      listing_type_id: sourceItem?.listing_type_id || "",
      price: form.get("price_override"),
    });
  }
  if (form.get("variant_classic")) {
    variantMap.set("gold_special", { listing_type_id: "gold_special", price: form.get("classic_price") || form.get("price_override") });
  }
  if (form.get("variant_premium")) {
    variantMap.set("gold_pro", { listing_type_id: "gold_pro", price: form.get("premium_price") || form.get("price_override") });
  }
  const variants = [...variantMap.values()];
  if (!variants.length) {
    alert("Selecione ao menos uma versão para criar.");
    return;
  }
  try {
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Preparando no servidor...";
    }
    const queued = await api("/api/clone/preview", {
      method: "POST",
      body: JSON.stringify({
        source: form.get("source"),
        targets,
        official_store_ids: officialStoreIds,
        variants,
        item_ids: itemIds,
        edits: {
          title: form.get("title_override"),
          sku: form.get("sku_suffix"),
          gtin: form.get("gtin_override"),
          listing_type_id: form.get("listing_type_override"),
          price: form.get("price_override"),
          stock: form.get("stock_override"),
          description: form.get("description_override"),
        },
      }),
    });
    const result = await waitForAsyncOperation(queued, (message) => {
      if (submitButton) submitButton.textContent = message.includes("fila") ? "Aguardando validação..." : "Validando anúncio...";
    });
    const jobs = result.jobs || [result];
    state.data.clone_jobs.unshift(...jobs);
    showToast(`${jobs.length} combinação(ões) preparada(s) para revisão.`);
    renderClone();
  } catch (error) {
    showToast(error.message || "Não foi possível gerar o preview.", "error");
    alert(error.message || "Não foi possível gerar o preview.");
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = "Preparar cópia";
    }
  }
});

// Answers typed in one combination's card, in the format the server expects:
// {item_id: {field_id: value}}. Returns a problem text instead when the form
// would resend a code Mercado Livre already refused.
function collectCloneAnswers(card) {
  const answers = {};
  let problem = "";
  const inputs = [...(card?.querySelectorAll("[data-clone-answer-item][data-clone-answer-field]") || [])];
  inputs.forEach((input) => {
    if (!input.value.trim()) return;
    const itemId = input.dataset.cloneAnswerItem;
    const unitControl = input.closest("label")?.querySelector("[data-clone-answer-unit]");
    const unit = unitControl?.dataset.cloneAnswerUnit || unitControl?.value || "";
    const rawValue = input.value.trim();
    const value = unit && !/[a-zA-Z]/.test(rawValue) ? `${rawValue} ${unit}` : rawValue;
    answers[itemId] ||= {};
    answers[itemId][input.dataset.cloneAnswerField] = value;
  });
  inputs.filter((input) => input.dataset.cloneRejected !== undefined).forEach((input) => {
    const itemId = input.dataset.cloneAnswerItem;
    const field = input.dataset.cloneAnswerField;
    const alternativeChosen = inputs.some((other) => other.dataset.cloneAlternativeTo === field
      && other.dataset.cloneAnswerItem === itemId && other.value.trim());
    if (!alternativeChosen && input.value.trim() && input.value.trim() === input.dataset.cloneRejected.trim()) {
      problem = `${itemId}: o Mercado Livre já recusou o código ${input.value.trim()}. Informe outro código ou escolha o motivo de não ter código.`;
      input.classList.add("input-error");
    }
  });
  return { answers, problem };
}

// Filling a field in one combination fills the same field of the same
// listing in the other combinations, unless that one was already changed.
document.querySelector("#clone-jobs")?.addEventListener("input", (event) => {
  const source = event.target.closest("[data-clone-answer-item][data-clone-answer-field]");
  if (!source) return;
  source.classList.remove("input-error");
  source.dataset.cloneEdited = "1";
  const selector = `[data-clone-answer-item="${CSS.escape(source.dataset.cloneAnswerItem)}"][data-clone-answer-field="${CSS.escape(source.dataset.cloneAnswerField)}"]`;
  document.querySelectorAll(`#clone-jobs ${selector}`).forEach((other) => {
    if (other === source || other.dataset.cloneEdited) return;
    other.value = source.value;
    other.classList.remove("input-error");
  });
});
document.querySelector("#clone-jobs")?.addEventListener("change", (event) => {
  if (event.target.matches?.("select[data-clone-answer-field]")) {
    event.target.dispatchEvent(new Event("input", { bubbles: true }));
  }
});

document.querySelector("#clone-jobs").addEventListener("click", async (event) => {
  const batchButton = event.target.closest("[data-execute-clone-batch]");
  if (batchButton) {
    const batchId = batchButton.dataset.executeCloneBatch;
    const jobs = state.data.clone_jobs.filter((job) => job.batch_id === batchId && CLONE_BATCH_STATUSES.includes(job.status));
    // Every combination is copied with the adjustments filled in its card.
    const fieldAnswers = {};
    for (const job of jobs) {
      const card = document.querySelector(`[data-clone-job-card="${CSS.escape(job.id)}"]`);
      const { answers, problem } = collectCloneAnswers(card);
      if (problem) {
        card?.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast(problem, "error");
        return;
      }
      if (Object.keys(answers).length) fieldAnswers[job.id] = answers;
    }
    batchButton.disabled = true;
    batchButton.textContent = "Copiando lote...";
    try {
      const queued = await api("/api/clone/execute-batch", {
        method: "POST",
        body: JSON.stringify({ batch_id: batchId, job_ids: jobs.map((job) => job.id), field_answers: fieldAnswers }),
      });
      const result = await waitForAsyncOperation(queued, (message) => {
        batchButton.textContent = message.includes("fila") ? "Cópia na fila..." : "Copiando lote...";
      });
      state.data.catalog.push(...(result.copied || []));
      const updated = new Map((result.jobs || []).map((job) => [job.id, job]));
      state.data.clone_jobs = state.data.clone_jobs.map((job) => updated.get(job.id) || job);
      const failed = (result.jobs || []).filter((job) => job.status !== "copied").length;
      showToast(`${(result.copied || []).length} anúncio(s) criado(s) no lote${failed ? `; ${failed} combinação(ões) precisam de revisão` : ""}.`, failed ? "error" : "success");
      render();
    } catch (error) {
      showToast(error.message || "Não foi possível executar o lote.", "error");
      batchButton.disabled = false;
      batchButton.textContent = "Copiar todas com os ajustes";
    }
    return;
  }
  const button = event.target.closest("[data-execute-clone]");
  if (!button) return;
  const card = button.closest("[data-clone-job-card]");
  const { answers: fieldAnswers, problem } = collectCloneAnswers(card);
  if (problem) {
    showToast(problem, "error");
    return;
  }
  button.disabled = true;
  button.textContent = "Copiando...";
  try {
    const queued = await api("/api/clone/execute", {
      method: "POST",
      body: JSON.stringify({ job_id: button.dataset.executeClone, field_answers: fieldAnswers }),
    });
    let result = await waitForAsyncOperation(queued, (message) => {
      button.textContent = message.includes("fila") ? "Cópia na fila..." : "Copiando...";
    });
    const confirmedCopies = new Map((result.copied || []).map(row => [row.id, row]));
    result = await followPendingPublication(result, async () => {
      const next = await api("/api/clone/execute", {method:"POST", manualProgress:false, body:JSON.stringify({job_id:button.dataset.executeClone,field_answers:fieldAnswers})});
      const checked = await waitForAsyncOperation(next, message => {button.textContent = message;});
      (checked.copied || []).forEach(row => confirmedCopies.set(row.id, row));
      checked.copied = [...confirmedCopies.values()];
      return checked;
    }, message => {button.textContent = message;}, value => value.job?.status === "confirmation_pending");
    state.data.catalog.push(...(result.copied || []));
    state.data.clone_jobs = state.data.clone_jobs.map((job) => (job.id === result.job.id ? result.job : job));
    showToast(result.job?.status === "confirmation_pending" ? "Aguardando confirmação do Mercado Livre. Use Conferir publicação; não será criada outra cópia." : result.job?.errors?.length ? "Confira os resultados de cada anúncio." : "Anúncios copiados com sucesso.");
    render();
  } catch (error) {
    showToast(error.message || "Não foi possível copiar os anúncios.", "error");
    alert(error.message || "Não foi possível copiar os anúncios.");
    button.disabled = false;
    button.textContent = "Copiar agora";
  }
});

async function loadCloneStores(id) {
  state.cloneStores[id] = {loading:true}; renderClone();
  try {
    const queued = await api('/api/clone/stores', {method:'POST',manualProgress:false,body:JSON.stringify({account_id:id})});
    const result = await waitForAsyncOperation(queued);
    state.cloneStores[id] = {stores:result.stores || []};
    const valid = new Set(state.cloneStores[id].stores.map(s=>s.value));
    state.cloneStoreSelections[id] = (state.cloneStoreSelections[id] || []).filter(value=>valid.has(value));
  } catch(error) { state.cloneStores[id] = {error:error.message}; }
  renderClone();
}
document.querySelector('#clone-targets')?.addEventListener('click', event=>{
  const button=event.target.closest('[data-clone-stores-retry]');
  if(button) loadCloneStores(button.dataset.cloneStoresRetry);
});
document.querySelector("#clone-targets")?.addEventListener("change", (event) => {
  const input = event.target.closest('input[type="checkbox"]');
  if (!input) return;
  if (input.dataset.cloneStoreAccount) {
    const id=input.dataset.cloneStoreAccount, selected=new Set(state.cloneStoreSelections[id] || []);
    if(input.checked) selected.add(input.value); else selected.delete(input.value);
    state.cloneStoreSelections[id]=[...selected]; return;
  }
  if (input.checked) state.cloneTargetIds.add(input.value);
  else state.cloneTargetIds.delete(input.value);
  if(input.checked) loadCloneStores(input.value); else renderClone();
});

document.querySelector("#scan-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formEl = event.currentTarget;
  const form = new FormData(formEl);
  try {
    const result = await api("/api/scan/items", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    state.data.scan_items = result.scan_items;
    formEl.reset();
    showToast("Produto adicionado ao Scan.");
    renderScan();
  } catch (error) {
    showToast(error.message || "Não foi possível criar o scan.", "error");
  }
});

document.querySelector("#scan-list").addEventListener("click", async (event) => {
  const deleteButton = event.target.closest("[data-delete-scan]");
  if (deleteButton) {
    const name = deleteButton.dataset.scanName || "este scan";
    if (!confirm(`Excluir ${name} e todo o histórico deste monitoramento?`)) return;
    deleteButton.disabled = true;
    try {
      const result = await api("/api/scan/delete", {
        method: "POST",
        body: JSON.stringify({ id: deleteButton.dataset.deleteScan }),
      });
      state.data.scan_items = result.scan_items;
      showToast("Scan excluído com sucesso.");
      renderScan();
    } catch (error) {
      deleteButton.disabled = false;
      showToast(error.message || "Não foi possível excluir o scan.", "error");
    }
    return;
  }
  const button = event.target.closest("[data-run-scan]");
  if (!button) return;
  button.disabled = true;
  button.textContent = "Escaneando...";
  try {
    const result = await api("/api/scan/run", {
      method: "POST",
      body: JSON.stringify({ id: button.dataset.runScan }),
    });
    state.data.scan_items = result.scan_items;
    showToast("Scan concluído e histórico atualizado.");
    renderScan();
  } catch (error) {
    showToast(error.message || "Não foi possível rodar o scan.", "error");
  }
});

document.querySelector("#scan-list").addEventListener("submit", async (event) => {
  const formEl = event.target.closest("[data-scan-update]");
  if (!formEl) return;
  event.preventDefault();
  const form = new FormData(formEl);
  try {
    const result = await api("/api/scan/update", {
      method: "POST",
      body: JSON.stringify({
        id: formEl.dataset.scanUpdate,
        minimum_price: form.get("minimum_price"),
      }),
    });
    state.data.scan_items = result.scan_items;
    showToast("Preço mínimo do Scan atualizado.");
    renderScan();
  } catch (error) {
    showToast(error.message || "Não foi possível atualizar o preço mínimo.", "error");
  }
});

document.querySelector("#competitor-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const formEl = event.currentTarget;
  const form = new FormData(formEl);
  try {
    const result = await api("/api/competitors/scan", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    state.data.competitors = result.competitors;
    showToast("Concorrente analisado com sucesso.");
    formEl.reset();
    formEl.elements.limit.value = "100";
    renderCompetitors();
  } catch (error) {
    showToast(error.message || "Não foi possível analisar o concorrente.", "error");
  }
});

document.querySelector("#competitors-list")?.addEventListener("click", async (event) => {
  const refreshButton = event.target.closest("[data-refresh-competitor]");
  const deleteButton = event.target.closest("[data-delete-competitor]");
  if (!refreshButton && !deleteButton) return;
  if (deleteButton) {
    const name = deleteButton.dataset.competitorName || "este concorrente";
    if (!confirm(`Remover ${name} do acompanhamento?`)) return;
    deleteButton.disabled = true;
    try {
      const result = await api("/api/competitors/delete", {
        method: "POST",
        body: JSON.stringify({ seller_id: deleteButton.dataset.deleteCompetitor }),
      });
      state.data.competitors = result.competitors;
      showToast("Concorrente removido.");
      renderCompetitors();
    } catch (error) {
      deleteButton.disabled = false;
      showToast(error.message || "Não foi possível remover o concorrente.", "error");
    }
    return;
  }
  refreshButton.disabled = true;
  refreshButton.textContent = "Atualizando...";
  try {
    const result = await api("/api/competitors/scan", {
      method: "POST",
      body: JSON.stringify({
        reference: refreshButton.dataset.refreshCompetitor,
        limit: refreshButton.dataset.competitorLimit || 100,
      }),
    });
    state.data.competitors = result.competitors;
    showToast("Dados públicos do concorrente atualizados.");
    renderCompetitors();
  } catch (error) {
    refreshButton.disabled = false;
    refreshButton.textContent = "Atualizar";
    showToast(error.message || "Não foi possível atualizar o concorrente.", "error");
  }
});

document.querySelector("#users-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!canManageUsers()) {
    showToast("Seu usuário não tem permissão para criar usuários.", "error");
    return;
  }
  const formEl = event.currentTarget;
  const form = new FormData(formEl);
  const result = await api("/api/users", {
    method: "POST",
    body: JSON.stringify(Object.fromEntries(form.entries())),
  });
  state.data.users = result.users;
  formEl.reset();
  formEl.querySelector("[data-profile-field]")?.setAttribute("hidden", "");
  showToast("Usuário criado com sucesso.");
  renderUsers();
});

document.addEventListener("change", (event) => {
  const roleSelect = event.target.closest('#page-usuarios select[name="role"]');
  if (!roleSelect) return;
  const field = roleSelect.closest("form")?.querySelector("[data-profile-field]");
  if (field) field.hidden = roleSelect.value !== "custom";
});

document.querySelector("#access-profile-new")?.addEventListener("click", () => openAccessProfileForm());
document.querySelector("#access-profile-cancel")?.addEventListener("click", () => {
  document.querySelector("#access-profile-form").hidden = true;
});

document.querySelector("#access-profiles-list")?.addEventListener("click", async (event) => {
  const edit = event.target.closest("[data-access-profile-edit]");
  if (edit) {
    openAccessProfileForm((state.accessProfiles || []).find((profile) => profile.id === edit.dataset.accessProfileEdit));
    return;
  }
  const remove = event.target.closest("[data-access-profile-delete]");
  if (!remove) return;
  const profile = (state.accessProfiles || []).find((item) => item.id === remove.dataset.accessProfileDelete);
  if (!profile || !window.confirm(`Excluir o perfil "${profile.name}"?`)) return;
  try {
    const result = await api("/api/access-profiles/delete", { method: "POST", body: JSON.stringify({ id: profile.id }) });
    state.accessProfiles = result.profiles || [];
    showToast("Perfil de acesso excluído.");
    renderUsers();
  } catch (error) {
    showToast(error.message || "Não foi possível excluir o perfil.", "error");
  }
});

document.querySelector("#access-profile-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const body = {
    id: form.elements.id.value,
    name: form.elements.name.value,
    description: form.elements.description.value,
    can_edit: form.elements.can_edit.checked,
    pages: [...form.querySelectorAll('input[name="pages"]:checked')].map((input) => input.value),
    reports: [...form.querySelectorAll('input[name="reports"]:checked')].map((input) => input.value),
  };
  try {
    const result = await api("/api/access-profiles/save", { method: "POST", body: JSON.stringify(body) });
    state.accessProfiles = result.profiles || [];
    form.hidden = true;
    showToast(`Perfil "${result.profile?.name || body.name}" salvo.`);
    renderUsers();
  } catch (error) {
    showToast(error.message || "Não foi possível salvar o perfil.", "error");
  }
});

document.querySelector("#users-list").addEventListener("submit", async (event) => {
  const formEl = event.target.closest("[data-user-update]");
  if (!formEl) return;
  event.preventDefault();
  if (!canManageUsers()) {
    showToast("Seu usuário não tem permissão para editar usuários.", "error");
    return;
  }
  const form = new FormData(formEl);
  const payload = Object.fromEntries(form.entries());
  payload.id = formEl.dataset.userUpdate;
  const result = await api("/api/users/update", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  state.data.users = result.users;
  showToast("Usuário atualizado com sucesso.");
  renderUsers();
});

document.querySelector("#meli-config-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!canManageOAuth()) {
    showToast("Apenas o usuário master pode alterar as credenciais OAuth.", "error");
    return;
  }
  const form = new FormData(event.currentTarget);
  const result = await api("/api/meli/config", {
    method: "POST",
    body: JSON.stringify(Object.fromEntries(form.entries())),
  });
  state.meliConfig = {
    ...state.meliConfig,
    ...result.config,
    suggested_redirect_uri: state.meliConfig.suggested_redirect_uri,
  };
  state.meta = await api("/api/meta");
  showToast("Configuração OAuth salva com sucesso.");
  render();
});

document.querySelector("#use-current-redirect").addEventListener("click", () => {
  if (!canManageOAuth()) {
    showToast("Apenas o usuário master pode alterar o Redirect URI.", "error");
    return;
  }
  const form = document.querySelector("#meli-config-form");
  form.redirect_uri.value = state.meliConfig?.suggested_redirect_uri || `${location.origin}/api/oauth/callback`;
});

document.querySelector("#notifications-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const result = await api("/api/notifications/config", {
    method: "POST",
    body: JSON.stringify({
      telegram: {
        enabled: form.get("telegram_enabled") === "on",
        bot_token: form.get("telegram_bot_token"),
        chat_id: form.get("telegram_chat_id"),
        alert_types: form.getAll("alert_types"),
      },
    }),
  });
  state.data.notifications = result.notifications;
  showToast("Configuração do Telegram salva com sucesso.");
  renderNotificationForm();
});

document.querySelector("#detect-telegram-chat").addEventListener("click", async () => {
  const box = document.querySelector("#telegram-chat-list");
  box.textContent = "Buscando chats recentes...";
  try {
    const result = await api("/api/notifications/telegram/updates", { method: "POST", body: "{}" });
    if (!result.chats?.length) {
      box.textContent = "Nenhum chat encontrado. Abra o bot no Telegram, envie /start e clique novamente.";
      return;
    }
    box.innerHTML = result.chats.map((chat) => `
      <button class="copy-chip telegram-chat-option" type="button" data-chat-id="${escapeAttr(chat.id)}">
        <small>${escapeText(chat.type || "chat")}</small>
        <strong>${escapeText(chat.title || chat.username || chat.id)} · ${escapeText(chat.id)}</strong>
      </button>
    `).join("");
  } catch (error) {
    box.textContent = error.message || "Não foi possível buscar os chats.";
  }
});

document.querySelector("#telegram-chat-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-chat-id]");
  if (!button) return;
  document.querySelector('#notifications-form input[name="telegram_chat_id"]').value = button.dataset.chatId;
  showToast("Chat ID preenchido.");
});

document.querySelector("#test-notifications").addEventListener("click", async () => {
  const result = await api("/api/notifications/test", {
    method: "POST",
    body: JSON.stringify({
      message: "Teste de alerta do CompeTIDOR: canal configurado.",
    }),
  });
  document.querySelector("#notification-status").textContent = JSON.stringify(result.results);
  if (result.results?.telegram?.ok === false) {
    showToast(result.results.telegram.error || result.results.telegram.status || "Teste do Telegram falhou.", "error");
  } else {
    showToast("Teste do Telegram enviado.");
  }
});

document.querySelector("#kit-source-account")?.addEventListener("change", (event) => {
  state.kitSource = event.target.value;
  state.kitComponents = [];
  state.kitPreview = null;
  state.kitPictures = [];
  document.querySelector("#kit-form").hidden = true;
  renderKits();
});

document.querySelector("#kit-target-account")?.addEventListener("change", (event) => {
  state.kitTarget = event.target.value;
});

document.querySelector("#kit-search")?.addEventListener("input", (event) => {
  state.kitSearch = event.target.value;
  scheduleRender("kit-search", renderKits, 180);
});

document.querySelector("#kit-products")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-kit-add]");
  if (!button) return;
  state.kitComponents.push({ item_id: button.dataset.kitAdd, quantity: 1 });
  state.kitPreview = null;
  document.querySelector("#kit-form").hidden = true;
  renderKits();
});

document.querySelector("#kit-components")?.addEventListener("input", (event) => {
  const input = event.target.closest("[data-kit-quantity]");
  if (!input) return;
  const component = state.kitComponents.find((row) => row.item_id === input.dataset.kitQuantity);
  if (component) component.quantity = Math.max(1, Number(input.value) || 1);
});

document.querySelector("#kit-components")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-kit-remove]");
  if (!button) return;
  state.kitComponents = state.kitComponents.filter((row) => row.item_id !== button.dataset.kitRemove);
  state.kitPreview = null;
  document.querySelector("#kit-form").hidden = true;
  renderKits();
});

document.querySelector("#kit-prepare")?.addEventListener("click", async (event) => {
  if (!state.kitComponents.length) {
    showToast("Selecione ao menos um produto para o kit.", "error");
    return;
  }
  if (!state.kitTarget) {
    showToast("Selecione a conta destino do kit.", "error");
    return;
  }
  const button = event.currentTarget;
  button.disabled = true;
  button.textContent = "Carregando dados oficiais...";
  try {
    const queued = await api("/api/kits/preview", {
      method: "POST",
      body: JSON.stringify({ source: state.kitSource, target: state.kitTarget, components: state.kitComponents }),
    });
    const preview = await waitForAsyncOperation(queued, (message) => {
      button.textContent = message.includes("fila") ? "Aguardando..." : "Montando o kit...";
    });
    applyKitPreview(preview);
    showToast("Kit preparado com dados oficiais dos produtos.");
  } catch (error) {
    showToast(error.message || "Não foi possível preparar o kit.", "error");
  } finally {
    button.disabled = false;
    button.textContent = "Preparar kit";
  }
});

document.querySelector('#kit-form input[name="title"]')?.addEventListener("input", (event) => {
  document.querySelector("[data-kit-title-counter]").textContent = `${event.target.value.length}/60`;
});

document.querySelector("#kit-pictures")?.addEventListener("click", (event) => {
  const remove = event.target.closest("[data-kit-picture-remove]");
  const left = event.target.closest("[data-kit-picture-left]");
  const right = event.target.closest("[data-kit-picture-right]");
  if (!remove && !left && !right) return;
  const index = Number((remove || left || right).dataset.kitPictureRemove
    ?? (left || right)?.dataset.kitPictureLeft
    ?? right?.dataset.kitPictureRight);
  if (remove) state.kitPictures.splice(index, 1);
  else {
    const target = left ? index - 1 : index + 1;
    [state.kitPictures[index], state.kitPictures[target]] = [state.kitPictures[target], state.kitPictures[index]];
  }
  renderKitPictures();
});

document.querySelector("#kit-pictures")?.addEventListener("dragstart", (event) => {
  const card = event.target.closest("[data-kit-picture-index]");
  if (!card) return;
  state.kitDragIndex = Number(card.dataset.kitPictureIndex);
  event.dataTransfer.effectAllowed = "move";
});

document.querySelector("#kit-pictures")?.addEventListener("dragover", (event) => {
  if (event.target.closest("[data-kit-picture-index]")) event.preventDefault();
});

document.querySelector("#kit-pictures")?.addEventListener("drop", (event) => {
  const card = event.target.closest("[data-kit-picture-index]");
  if (!card || state.kitDragIndex === null) return;
  event.preventDefault();
  const targetIndex = Number(card.dataset.kitPictureIndex);
  const [picture] = state.kitPictures.splice(state.kitDragIndex, 1);
  state.kitPictures.splice(targetIndex, 0, picture);
  state.kitDragIndex = null;
  renderKitPictures();
});

document.querySelector("#kit-picture-upload")?.addEventListener("change", async (event) => {
  if (!state.kitTarget) {
    showToast("Selecione primeiro a conta destino do kit.", "error");
    event.target.value = "";
    return;
  }
  const files = [...event.target.files];
  for (let index = 0; index < files.length; index += 1) {
    const file = files[index];
    try {
      setKitProgress(Math.round((index / Math.max(1, files.length)) * 100), `Enviando ${file.name}`, "Enviando fotos");
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const { width, height } = await imageDimensions(dataUrl, file.name);
      if (width < 500 || height < 500) throw new Error(`a imagem tem ${width} x ${height} px; o mínimo é 500 x 500 px.`);
      const queued = await api("/api/kits/picture", {
        method: "POST",
        body: JSON.stringify({
          account_id: state.kitTarget,
          filename: file.name,
          data_url: dataUrl,
          width,
          height,
        }),
      });
      const uploaded = await waitForAsyncOperation(queued);
      state.kitPictures.push({ id: uploaded.id, preview: dataUrl });
      renderKitPictures();
    } catch (error) {
      showToast(`${file.name}: ${error.message || "falha no upload"}`, "error");
    }
  }
  setKitProgress(null);
  event.target.value = "";
});

document.querySelector("#kit-form")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!state.kitTarget) {
    showToast("Selecione a conta destino.", "error");
    return;
  }
  if (state.kitPictures.length > 12) {
    showToast(`Exclua ${state.kitPictures.length - 12} foto(s) antes de publicar.`, "error");
    return;
  }
  const form = new FormData(event.currentTarget);
  const button = event.currentTarget.querySelector('button[type="submit"]');
  button.disabled = true;
  setKitProgress(10, "Validando atributos e imagens.", "Publicando kit");
  try {
    const fields = Object.fromEntries(form.entries());
    for (const name of ["package_weight", "package_height", "package_width", "package_length"]) {
      const unit = name === "package_weight" ? "kg" : "cm";
      fields[name] = withUnit(fields[name], unit);
    }
    const queued = await api("/api/kits/create", {
      method: "POST",
      body: JSON.stringify({
        source: state.kitSource,
        target: state.kitTarget,
        components: state.kitComponents,
        pictures: state.kitPictures.map(({ id, source }) => ({ id, source })),
        fields,
        answers: collectKitAnswers(),
      }),
    });
    const result = await waitForAsyncOperation(queued, (message) => {
      setKitProgress(55, message || "Criando anúncio oficial.", "Publicando kit");
    });
    setKitProgress(100, `Anúncio ${result.item?.id || ""} criado com sucesso.`, "Kit publicado");
    state.kitPendingFields = [];
    renderKitPendingFields();
    if (result.item) state.data.catalog.push(result.item);
    const resultLink = document.querySelector("#kit-result-link");
    if (resultLink) {
      resultLink.hidden = !result.item?.permalink;
      resultLink.href = result.item?.permalink || "#";
      resultLink.textContent = result.item?.id
        ? `Abrir anúncio ${result.item.id} no Mercado Livre`
        : "Abrir anúncio no Mercado Livre";
    }
    showToast(`Kit publicado com sucesso${result.item?.id ? `: ${result.item.id}` : ""}.`);
  } catch (error) {
    state.kitPendingFields = Array.isArray(error.pending_fields) ? error.pending_fields : [];
    renderKitPendingFields();
    if (state.kitPendingFields.length) {
      document.querySelector("#kit-required-fields")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setKitProgress(100, error.message || "Não foi possível publicar.", "Falha na publicação");
    showToast(error.message || "Não foi possível publicar o kit.", "error");
  } finally {
    button.disabled = false;
  }
});

document.querySelector("#setup-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = document.querySelector("#setup-feedback");
  const form = new FormData(event.currentTarget);
  feedback.textContent = "";
  try {
    const result = await api("/api/auth/setup-master", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    state.currentUser = result.user;
    showApp();
    await load();
    startupRecovery.complete();
  } catch (error) {
    feedback.textContent = error.message || "Não foi possível criar o usuário master.";
  }
});

document.querySelector("#login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const feedback = document.querySelector("#login-feedback");
  const button = event.currentTarget.querySelector('button[type="submit"]');
  if(button.disabled)return;
  button.disabled=true;button.textContent='Entrando…';
  const form = new FormData(event.currentTarget);
  feedback.textContent = "";
  try {
    const result = await api("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    state.currentUser = result.user;
    showApp();
    await load();
    startupRecovery.complete();
  } catch (error) {
    if (error.setup_required) {
      showSetup();
      return;
    }
    feedback.textContent = error.message || "Não foi possível entrar.";
  } finally {button.disabled=false;button.textContent='Entrar';}
});

async function logout() {
  await api("/api/auth/logout", { method: "POST", body: "{}" });
  startupRecovery.complete();
  state.currentUser = null;
  showLogin();
}

document.addEventListener("click", (event) => {
  if (!event.target.closest("#logout")) return;
  logout();
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem("competidor-theme", state.theme);
  applyTheme();
});
window.addEventListener("hashchange", () => {
  document.querySelector("#current-user")?.classList.remove("mobile-open");
  if (state.data) render();
});

const currentUserMenu = document.querySelector("#current-user");
function toggleMobileUserMenu(force) {
  if (!currentUserMenu || !window.matchMedia("(max-width: 780px)").matches) return;
  const open = typeof force === "boolean" ? force : !currentUserMenu.classList.contains("mobile-open");
  currentUserMenu.classList.toggle("mobile-open", open);
  currentUserMenu.setAttribute("aria-expanded", String(open));
}
currentUserMenu?.addEventListener("click", (event) => {
  if (event.target.closest("#logout")) return;
  event.stopPropagation();
  toggleMobileUserMenu();
});
currentUserMenu?.addEventListener("keydown", (event) => {
  if (!['Enter', ' '].includes(event.key)) return;
  event.preventDefault();
  toggleMobileUserMenu();
});
document.addEventListener("click", (event) => {
  if (!currentUserMenu || currentUserMenu.contains(event.target)) return;
  toggleMobileUserMenu(false);
});
window.addEventListener("resize", () => {
  if (!window.matchMedia("(max-width: 780px)").matches) {
    currentUserMenu?.classList.remove("mobile-open");
    currentUserMenu?.setAttribute("aria-expanded", "false");
    return;
  }
  centerMobileNavigation(false);
});

let dashboardRefreshing = false;
window.setInterval(async () => {
  if(navigator.onLine===false)return;
  if (!document.hidden && state.currentUser && ['anuncios','catalogo'].includes(state.route) && state.catalogLoaded && !state.catalogLoading && Date.now()-(state.catalogFetchedAt||0)>30000 && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) {
    loadCatalogInBackground(true);
  }
  if (document.hidden || !state.currentUser || !state.data || state.route !== 'dashboard' || dashboardRefreshing) return;
  dashboardRefreshing = true;
  try {
    const fresh = await api('/api/dashboard', {manualProgress:false,retryPrompt:false,timeoutMs:20000});
    for (const key of ['operations','recent_sales','metrics','accounts']) if(fresh[key])state.data[key]=fresh[key];
    renderDashboard();
  } catch (_) { /* Retry next interval; preserve the visible snapshot. */ }
  finally { dashboardRefreshing=false; }
}, 30000);

window.setInterval(async () => {
  if (state.route !== "contas" || !state.data?.accounts?.some((account) => account.sync_progress?.status === "running")) return;
  try {
    const dashboard = await api("/api/dashboard");
    state.data.accounts = dashboard.accounts || state.data.accounts;
    renderAccounts();
  } catch (_) {
    // A próxima rodada tenta novamente sem interromper o uso da página.
  }
}, 2500);

const sidebar = document.querySelector(".sidebar");
sidebar?.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    sidebar.classList.add("force-collapsed");
    link.blur();
  });
});
sidebar?.addEventListener("mouseleave", () => sidebar.classList.remove("force-collapsed"));

function installStartupRecovery(check) {
  let running=false, timer=null, failures=0, notice=null, pending=true;
  const clearTimer=()=>{if(timer!==null){clearTimeout(timer);timer=null;}};
  function show(message) {
    if(!notice){
      notice=document.createElement('section');notice.className='connection-recovery';notice.setAttribute('role','status');
      const heading=document.createElement('strong');heading.textContent='Conexão temporariamente indisponível';
      const detail=document.createElement('p');detail.dataset.recoveryDetail='';
      const retry=document.createElement('button');retry.type='button';retry.textContent='Tentar reconectar';retry.onclick=attempt;
      notice.append(heading,detail,retry);document.body.append(notice);
    }
    notice.querySelector('[data-recovery-detail]').textContent=message;
    notice.querySelector('button').disabled=running;
  }
  async function attempt() {
    if(running || !pending)return;
    clearTimer();
    if(navigator.onLine===false){show('Sem conexão com a internet. A página foi preservada; tentaremos novamente quando a conexão voltar.');return;}
    running=true;if(notice)notice.querySelector('button').disabled=true;
    try {
      await check();pending=false;failures=0;notice?.remove();notice=null;
    } catch(error) {
      if(!pending)return;
      failures++;
      const delay=Math.min(60000,5000*2**Math.min(failures-1,4));
      show('Não foi possível carregar a aplicação agora. A página foi preservada. Nova tentativa automática em '+(delay/1000)+' segundos.');
      timer=setTimeout(()=>{timer=null;if(document.hidden){timer=setTimeout(attempt,30000);}else attempt();},delay);
    } finally {running=false;if(notice)notice.querySelector('button').disabled=false;}
  }
  window.addEventListener('online',()=>{if(pending)attempt();});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden && pending)attempt();});
  attempt();
  return {retry:attempt,complete:()=>{pending=false;clearTimer();notice?.remove();notice=null;}};
}

function fixStaticCopyLabels() {
  const descriptionInput = document.querySelector('input[name="description_override"]');
  if (descriptionInput) {
    const textarea = document.createElement("textarea");
    textarea.name = descriptionInput.name;
    textarea.placeholder = descriptionInput.placeholder;
    textarea.value = descriptionInput.value || "";
    textarea.rows = 7;
    descriptionInput.replaceWith(textarea);
  }
  const fieldLabels = {
    title_override: "Título padrão ",
    sku_suffix: "SKU ",
    price_override: "Preço ",
    stock_override: "Estoque ",
    description_override: "Descrição ",
  };
  Object.entries(fieldLabels).forEach(([name, text]) => {
    const input = document.querySelector(`[name="${name}"]`);
    const label = input?.closest("label");
    if (label?.firstChild) label.firstChild.textContent = text;
  });
  const listingType = document.querySelector('select[name="listing_type_override"]');
  if (listingType) {
    const labels = {
      "": "Mesmo tipo do anúncio",
      gold_special: "Clássico",
      gold_pro: "Premium",
    };
    [...listingType.options].forEach((option) => {
      option.textContent = labels[option.value] || option.textContent;
    });
    const label = listingType.closest("label");
    if (label?.firstChild) label.firstChild.textContent = "Tipo de anúncio ";
  }
}

if (!location.hash) location.hash = "#/dashboard";
applyTheme();
fixStaticCopyLabels();
const startupRecovery = installStartupRecovery(checkSession);

