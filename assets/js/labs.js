/* Browser lessons for tensor offsets and pass-boundary publication. */
(() => {
  'use strict';

  const get = (id) => document.getElementById(id);

  function memoryCell(value, isPadding = false) {
    const cell = document.createElement('span');
    cell.className = isPadding ? 'memory-cell padding' : 'memory-cell';
    cell.textContent = value;
    return cell;
  }

  function connectStrideLab() {
    const rows = get('rows');
    const columns = get('cols');
    const pitch = get('pitch');
    const transpose = get('transpose');
    const physicalGrid = get('physical-grid');
    const logicalGrid = get('logical-grid');

    function render() {
      const physicalRows = Number(rows.value);
      const physicalColumns = Number(columns.value);
      pitch.min = String(physicalColumns);
      if (Number(pitch.value) < physicalColumns) pitch.value = String(physicalColumns);
      const physicalStride = Number(pitch.value);

      get('row-val').textContent = physicalRows;
      get('col-val').textContent = physicalColumns;
      get('pitch-val').textContent = physicalStride;
      physicalGrid.style.setProperty('--cols', physicalStride);
      physicalGrid.replaceChildren();
      for (let index = 0; index < physicalRows * physicalStride; index++) {
        physicalGrid.append(memoryCell(index, index % physicalStride >= physicalColumns));
      }

      const logicalRows = transpose.checked ? physicalColumns : physicalRows;
      const logicalColumns = transpose.checked ? physicalRows : physicalColumns;
      const rowStride = transpose.checked ? 1 : physicalStride;
      const columnStride = transpose.checked ? physicalStride : 1;
      logicalGrid.style.setProperty('--cols', logicalColumns);
      logicalGrid.replaceChildren();
      for (let row = 0; row < logicalRows; row++) {
        for (let column = 0; column < logicalColumns; column++) {
          logicalGrid.append(memoryCell(row * rowStride + column * columnStride));
        }
      }
      const extent = (logicalRows - 1) * rowStride + (logicalColumns - 1) * columnStride + 1;
      get('stride-output').textContent =
        `Logical shape ${logicalRows} × ${logicalColumns}. Row stride ${rowStride}, column stride ${columnStride}, minimum extent ${extent} floats.`;
    }

    for (const control of [rows, columns, pitch, transpose]) {
      control.addEventListener('input', render);
    }
    render();
  }

  function connectMutationLab() {
    const physical = [[1, 2], [3, 4], [5, 6]];
    const startingRows = [0, 1];
    const weights = get('active-weights');
    const message = get('mutation-output');
    const meta = get('mutation-meta');
    const prepare = get('prepare-mutation');
    const cancel = get('cancel-mutation');
    const selection = get('mutation-select');
    const run = get('run-pass');
    const reset = get('reset-mutation');

    let revision = 1;
    let clock = 0;
    let active = startingRows;
    let pending = null;

    function render(text) {
      weights.replaceChildren(...active.flatMap((row) => physical[row].map((weight) => memoryCell(weight))));
      meta.textContent = `Revision ${revision} · ${clock} admitted passes · ${active.length} active rows · 6 physical floats`;
      message.textContent = text;
      prepare.disabled = selection.disabled = Boolean(pending);
      cancel.disabled = pending === null;
    }

    prepare.addEventListener('click', () => {
      const choices = {grow: [0, 1, 2], prune: [0], reverse: [...active].reverse()};
      const rows = choices[selection.value];
      if (rows.length === active.length && rows.every((row, index) => row === active[index])) {
        render('That row selection is already active. Choose another edit.');
        return;
      }
      pending = {rows, target: clock + 3};
      render(`Prepared revision ${revision + 1} for pass ${pending.target}. The current selection is still active.`);
      run.focus();
    });

    run.addEventListener('click', () => {
      clock++;
      if (pending && clock === pending.target) {
        active = pending.rows;
        revision++;
        pending = null;
        render(`Published revision ${revision} before pass ${clock}. Physical values stayed in place.`);
      } else {
        render(pending
          ? `Admitted pass ${clock} on revision ${revision}. Target pass: ${pending.target}.`
          : `Admitted pass ${clock} on revision ${revision}.`);
      }
    });

    cancel.addEventListener('click', () => {
      pending = null;
      render('Cancelled the pending edit. The current selection is still active.');
      prepare.focus();
    });

    reset.addEventListener('click', () => {
      revision = 1;
      clock = 0;
      active = startingRows;
      pending = null;
      selection.value = 'grow';
      render('Restored the starting selection.');
    });

    weights.style.setProperty('--cols', '2');
    render('Prepare an edit to start.');
  }

  if (get('stride-lab')) connectStrideLab();
  if (get('mutation-lab')) connectMutationLab();
})();
