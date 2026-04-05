// =============================================
// FRETE LOG — App Logic com localStorage
// =============================================

const DEFAULT_DATA = {
  titulo: 'Registro de Transporte #128',
  info: {
    data: '12/10/2023',
    origem: 'Santos',
    destino: 'Campinas',
    janelaIni: '07:30',
    janelaFim: '16:30',
    tipoTrabalho: "Full Container 40'",
    terminal: 'Terminal de Santos',
    terminalAtivo: true,
    motorista: 'Carlos Silva',
    caminhaoDesc: 'Branco',
    caminhaoPlaca: 'ABC1D23'
  },
  terminais: [
    'Terminal de Santos',
    'Tecon Santos',
    'BTP Santos',
    'Terminal de Paranaguá'
  ],
  valores: {
    tipo: 'Local',
    valorBruto: 4500
  },
  carga: {
    container1: 'TGBU2034567',
    container2: 'TRLU1234567'
  },
  observacoes: 'Viagem tranquila, descarga rápida em Campinas. Carga lacrada.'
};

// ---- LocalStorage + Data Migration ----
function migrateData(data) {
  // Ensure nested objects exist
  if (!data.info) data.info = {};
  if (!data.valores) data.valores = {};
  if (!data.carga) data.carga = {};

  // Migrate: transportadora → terminal
  if (!data.info.terminal) {
    data.info.terminal = data.info.transportadora || DEFAULT_DATA.info.terminal;
  }
  if (data.info.terminalAtivo === undefined) {
    data.info.terminalAtivo = data.info.transportadoraAtiva !== undefined
      ? data.info.transportadoraAtiva : true;
  }
  // Ensure terminais list exists
  if (!Array.isArray(data.terminais) || data.terminais.length === 0) {
    data.terminais = JSON.parse(JSON.stringify(DEFAULT_DATA.terminais));
  }
  // Ensure valores.tipo exists
  if (!data.valores.tipo) data.valores.tipo = 'Local';
  if (!data.valores.valorBruto) data.valores.valorBruto = DEFAULT_DATA.valores.valorBruto;
  // Ensure carga fields
  if (!data.carga.container1) data.carga.container1 = DEFAULT_DATA.carga.container1;
  if (!data.carga.container2) data.carga.container2 = DEFAULT_DATA.carga.container2;
  // Ensure observacoes
  if (!data.observacoes) data.observacoes = DEFAULT_DATA.observacoes;

  return data;
}

function loadData() {
  try {
    const s = localStorage.getItem('freteLogData');
    const data = s ? JSON.parse(s) : JSON.parse(JSON.stringify(DEFAULT_DATA));
    return migrateData(data);
  } catch { return JSON.parse(JSON.stringify(DEFAULT_DATA)); }
}
function saveData() {
  localStorage.setItem('freteLogData', JSON.stringify(appData));
}

let appData = loadData();

// ---- Format BRL ----
function brl(v) {
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ---- Commission rates ----
const RATES = { Local: 0.25, Internacional: 0.20 };

// ---- Render all fields (null-safe) ----
function set(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}
function render() {
  const { titulo, info: ig, valores: vc, carga, observacoes } = appData;
  set('displayTitulo', titulo);
  set('displayData', ig.data);
  set('displayOrigem', `ORIGEM: ${ig.origem} →`);
  set('displayDestino', `DESTINO: ${ig.destino}`);
  set('displayJanela', `${ig.janelaIni} - ${ig.janelaFim}`);
  set('displayTipoTrabalho', ig.tipoTrabalho);

  const termEl = document.getElementById('displayTransportadora');
  if (termEl) {
    termEl.textContent = ig.terminal;
    termEl.style.opacity = ig.terminalAtivo ? '1' : '0.4';
  }
  const tog = document.getElementById('toggleAtivo');
  if (tog) tog.checked = ig.terminalAtivo;

  set('displayMotorista', ig.motorista);
  set('displayCaminhao', `${ig.caminhaoDesc}/${ig.caminhaoPlaca}`);

  const pct = RATES[vc.tipo] ?? 0.25;
  const comissao = vc.valorBruto * pct;
  const liquido = vc.valorBruto - comissao;
  const badge = document.getElementById('displayTipo');
  if (badge) {
    badge.textContent = vc.tipo;
    badge.className = `tipo-badge tipo-badge--${vc.tipo === 'Local' ? 'local' : 'inter'}`;
  }
  set('displayValorBruto', brl(vc.valorBruto));
  set('displayComissao', brl(comissao));
  set('displayComissaoPct', `${(pct * 100).toFixed(0)}%`);
  set('displayLiquido', brl(liquido));
  set('displayContainer1', carga.container1);
  set('displayContainer2', carga.container2);
  set('displayObservacoes', observacoes);
}

// ---- Modal system ----
const editModal = document.getElementById('editModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalSaveBtn = document.getElementById('modalSaveBtn');
let currentSaveHandler = null;

function openModal(title, html, onSave) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  currentSaveHandler = onSave;
  editModal.setAttribute('aria-hidden', 'false');
  editModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(() => { const f = modalBody.querySelector('input,textarea'); if (f) f.focus(); }, 350);
}

function closeModal() {
  editModal.classList.remove('active');
  editModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
document.getElementById('modalCancelBtn').addEventListener('click', closeModal);
editModal.addEventListener('click', e => { if (e.target === editModal) closeModal(); });

modalSaveBtn.addEventListener('click', () => {
  if (currentSaveHandler) currentSaveHandler();
  saveData();
  render();
  modalSaveBtn.textContent = '✓ Salvo';
  modalSaveBtn.classList.add('saved');
  setTimeout(() => {
    closeModal();
    setTimeout(() => { modalSaveBtn.textContent = 'Salvar'; modalSaveBtn.classList.remove('saved'); }, 350);
  }, 650);
});

// ---- Helpers ----
function val(id) { return document.getElementById(id)?.value || ''; }
function numVal(id, fallback = 0) { return parseFloat(document.getElementById(id)?.value) || fallback; }
function toInputDate(brDate) {
  const p = brDate.split('/');
  return p.length === 3 ? `${p[2]}-${p[1]}-${p[0]}` : '';
}
function fromInputDate(iso) {
  const p = iso.split('-');
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : '';
}

// ---- Edit: Título ----
document.getElementById('editTituloBtn').addEventListener('click', () => {
  openModal('Editar Título', `
    <div class="form-group">
      <label class="form-label">Título do Registro</label>
      <input class="form-input" id="fTitulo" type="text" value="${appData.titulo}" />
    </div>`, () => {
    const v = val('fTitulo').trim();
    if (v) appData.titulo = v;
  });
});

// ---- Edit: Informações Gerais ----
document.getElementById('editInfoBtn').addEventListener('click', () => {
  const ig = appData.info;
  openModal('Informações Gerais', `
    <div class="form-group">
      <label class="form-label">Data</label>
      <input class="form-input" id="fData" type="date" value="${toInputDate(ig.data)}" />
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Origem</label>
        <input class="form-input" id="fOrigem" type="text" value="${ig.origem}" />
      </div>
      <div class="form-group">
        <label class="form-label">Destino</label>
        <input class="form-input" id="fDestino" type="text" value="${ig.destino}" />
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Janela início</label>
        <input class="form-input" id="fJanIni" type="time" value="${ig.janelaIni}" />
      </div>
      <div class="form-group">
        <label class="form-label">Janela fim</label>
        <input class="form-input" id="fJanFim" type="time" value="${ig.janelaFim}" />
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Tipo de Trabalho</label>
      <input class="form-input" id="fTipo" type="text" value="${ig.tipoTrabalho}" />
    </div>
    <div class="form-group">
      <label class="form-label">Terminal</label>
      <div class="terminal-select-row">
        <select class="form-input" id="fTerminal">
          ${appData.terminais.map(t => `<option value="${t}" ${ig.terminal === t ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
        <button type="button" class="btn-manage-term" id="btnManageTerm" title="Gerenciar terminais">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
        </button>
      </div>
    </div>
    <div class="term-manager" id="termManager" style="display:none">
      <div class="term-manager-head">Gerenciar Terminais</div>
      <ul class="term-list" id="termList"></ul>
      <div class="term-add-row">
        <input class="form-input" id="fNewTerm" type="text" placeholder="Nome do terminal..." />
        <button type="button" class="btn-add-term" id="btnAddTerm">Adicionar</button>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">Motorista</label>
      <input class="form-input" id="fMotorista" type="text" value="${ig.motorista}" />
    </div>
    <div class="form-row">
      <div class="form-group">
        <label class="form-label">Caminhão (cor/desc)</label>
        <input class="form-input" id="fCamDesc" type="text" value="${ig.caminhaoDesc}" />
      </div>
      <div class="form-group">
        <label class="form-label">Placa</label>
        <input class="form-input" id="fCamPlaca" type="text" value="${ig.caminhaoPlaca}" style="text-transform:uppercase" />
      </div>
    </div>`, () => {
    const d = fromInputDate(val('fData'));
    if (d) ig.data = d;
    if (val('fOrigem').trim()) ig.origem = val('fOrigem').trim();
    if (val('fDestino').trim()) ig.destino = val('fDestino').trim();
    if (val('fJanIni')) ig.janelaIni = val('fJanIni');
    if (val('fJanFim')) ig.janelaFim = val('fJanFim');
    if (val('fTipo').trim()) ig.tipoTrabalho = val('fTipo').trim();
    const selTerm = document.getElementById('fTerminal')?.value;
    if (selTerm) ig.terminal = selTerm;
    if (val('fMotorista').trim()) ig.motorista = val('fMotorista').trim();
    if (val('fCamDesc').trim()) ig.caminhaoDesc = val('fCamDesc').trim();
    if (val('fCamPlaca').trim()) ig.caminhaoPlaca = val('fCamPlaca').trim().toUpperCase();
  });

  // Terminal manager logic
  setTimeout(() => {
    function renderTermList() {
      const list = document.getElementById('termList');
      if (!list) return;
      list.innerHTML = appData.terminais.map((t, i) => `
        <li class="term-item">
          <span>${t}</span>
          <button type="button" class="btn-del-term" data-i="${i}" aria-label="Remover">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </li>`).join('');
      list.querySelectorAll('.btn-del-term').forEach(btn => {
        btn.addEventListener('click', () => {
          const i = parseInt(btn.dataset.i);
          appData.terminais.splice(i, 1);
          // update select options
          const sel = document.getElementById('fTerminal');
          if (sel) {
            const cur = sel.value;
            sel.innerHTML = appData.terminais.map(t => `<option value="${t}" ${cur === t ? 'selected' : ''}>${t}</option>`).join('');
          }
          renderTermList();
        });
      });
    }

    document.getElementById('btnManageTerm')?.addEventListener('click', () => {
      const mgr = document.getElementById('termManager');
      if (mgr) {
        const isOpen = mgr.style.display !== 'none';
        mgr.style.display = isOpen ? 'none' : 'block';
        if (!isOpen) renderTermList();
      }
    });

    document.getElementById('btnAddTerm')?.addEventListener('click', () => {
      const input = document.getElementById('fNewTerm');
      const name = input?.value.trim();
      if (!name) return;
      if (!appData.terminais.includes(name)) {
        appData.terminais.push(name);
        const sel = document.getElementById('fTerminal');
        if (sel) {
          const opt = document.createElement('option');
          opt.value = name; opt.textContent = name; opt.selected = true;
          sel.appendChild(opt);
        }
      }
      if (input) input.value = '';
      renderTermList();
    });

    document.getElementById('fNewTerm')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); document.getElementById('btnAddTerm')?.click(); }
    });
  }, 150);
});


// ---- Edit: Valores e Custos ----
document.getElementById('editValoresBtn').addEventListener('click', () => {
  const vc = appData.valores;
  openModal('Valores e Custos', `
    <div class="form-group">
      <label class="form-label">Tipo de Cálculo</label>
      <div class="seg-control">
        <button type="button" class="seg-btn ${vc.tipo === 'Local' ? 'seg-btn--active' : ''}" data-tipo="Local">🏠 Local</button>
        <button type="button" class="seg-btn ${vc.tipo === 'Internacional' ? 'seg-btn--active' : ''}" data-tipo="Internacional">🌐 Internacional</button>
      </div>
      <p class="seg-hint" id="segHint">${vc.tipo === 'Local' ? 'Comissão: 25% do valor bruto' : 'Comissão: 20% do valor bruto'}</p>
    </div>
    <div class="form-group">
      <label class="form-label">Valor Bruto (R$)</label>
      <input class="form-input" id="fBruto" type="number" inputmode="decimal" min="0" step="0.01" value="${vc.valorBruto}" />
    </div>
    <div class="calc-preview" id="calcPreview"></div>`, () => {
    const tipoEl = document.querySelector('.seg-btn--active');
    if (tipoEl) vc.tipo = tipoEl.dataset.tipo;
    vc.valorBruto = numVal('fBruto');
  });

  // Segmented control interaction
  setTimeout(() => {
    let selectedTipo = vc.tipo;

    function updatePreview() {
      const bruto = numVal('fBruto');
      const pct = RATES[selectedTipo] ?? 0.25;
      const comissao = bruto * pct;
      const liquido = bruto - comissao;
      const el = document.getElementById('calcPreview');
      if (el) el.innerHTML = `
        <div class="preview-row"><span>Tipo:</span><strong>${selectedTipo}</strong></div>
        <div class="preview-row"><span>Comissão (${(pct*100).toFixed(0)}%):</span><strong>${brl(comissao)}</strong></div>
        <div class="preview-row preview-total"><span>Valor Líquido:</span><strong>${brl(liquido)}</strong></div>`;
    }

    document.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('seg-btn--active'));
        btn.classList.add('seg-btn--active');
        selectedTipo = btn.dataset.tipo;
        const hint = document.getElementById('segHint');
        if (hint) hint.textContent = selectedTipo === 'Local' ? 'Comissão: 25% do valor bruto' : 'Comissão: 20% do valor bruto';
        updatePreview();
      });
    });

    updatePreview();
    document.getElementById('fBruto')?.addEventListener('input', updatePreview);
  }, 100);
});



// ---- Edit: Carga ----
document.getElementById('editCargaBtn').addEventListener('click', () => {
  const c = appData.carga;
  openModal('Identificação da Carga', `
    <div class="form-group">
      <label class="form-label">Nº Container 1</label>
      <input class="form-input" id="fC1" type="text" value="${c.container1}" style="text-transform:uppercase" />
    </div>
    <div class="form-group">
      <label class="form-label">Nº Container 2</label>
      <input class="form-input" id="fC2" type="text" value="${c.container2}" style="text-transform:uppercase" />
    </div>`, () => {
    if (val('fC1').trim()) c.container1 = val('fC1').trim().toUpperCase();
    if (val('fC2').trim()) c.container2 = val('fC2').trim().toUpperCase();
  });
});

// ---- Edit: Observações ----
document.getElementById('editObsBtn').addEventListener('click', () => {
  openModal('Observações Adicionais', `
    <div class="form-group">
      <label class="form-label">Observações</label>
      <textarea class="form-input form-textarea" id="fObs">${appData.observacoes}</textarea>
    </div>`, () => {
    appData.observacoes = document.getElementById('fObs')?.value.trim() || appData.observacoes;
  });
});

// ---- Toggle terminal ----
document.getElementById('toggleAtivo').addEventListener('change', function () {
  appData.info.terminalAtivo = this.checked;
  saveData();
  render();
});

// ---- Init ----
render();
console.log('%cFRETE LOG ✓', 'color:#1e4fc5;font-weight:bold;font-size:14px');
