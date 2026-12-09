let batches = JSON.parse(localStorage.getItem('mijnlabels')) || [
{ text: 'voorbeeld label 1\npartij A', count: 4}
];
function savetomemory() {
  localStorage.setItem('mijnlabels', JSON.stringify(batches));
} 
[
    { text: "Voorbeeld Label 1\nPartij A", count: 4 },
    { text: "Voorbeeld Label 2\nPartij B", count: 7 }
  ];

  function setPreset(w, h, lw, lh, c, r, px, fs, rot) {
    document.getElementById('pageW').value = w;
    document.getElementById('pageH').value = h;
    document.getElementById('marginTop').value = 0;
    document.getElementById('marginLeft').value = 0;
    document.getElementById('labelW').value = lw;
    document.getElementById('labelH').value = lh;
    document.getElementById('cols').value = c;
    document.getElementById('rows').value = r;
    document.getElementById('padX').value = px;
    document.getElementById('fontSize').value = fs;
    document.getElementById('rotateText').checked = rot;
    renderPreview();
  }

  function updateBatchUI() {
    const list = document.getElementById('batchList');
    list.innerHTML = '';
    batches.forEach(function(b, i) {
      const div = document.createElement('div');
      div.className = 'item-row';
      
      const textSpan = document.createElement('span');
      textSpan.style.whiteSpace = 'pre-line';
      textSpan.textContent = b.text;

      const rightDiv = document.createElement('div');
      const badge = document.createElement('span');
      badge.style.fontWeight = 'bold';
      badge.style.marginRight = '8px';
      badge.textContent = b.count + 'x';

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-red';
      delBtn.textContent = 'X';
      delBtn.onclick = function() {
        batches.splice(i, 1);
        savetomemory();
        updateBatchUI();
        renderPreview();
      };

      rightDiv.appendChild(badge);
      rightDiv.appendChild(delBtn);
      div.appendChild(textSpan);
      div.appendChild(rightDiv);
      list.appendChild(div);
    });
  }

  function renderPreview() {
    const pageW = parseFloat(document.getElementById('pageW').value) || 210;
    const pageH = parseFloat(document.getElementById('pageH').value) || 297;
    const marginTop = parseFloat(document.getElementById('marginTop').value) || 0;
    const marginLeft = parseFloat(document.getElementById('marginLeft').value) || 0;
    const labelW = parseFloat(document.getElementById('labelW').value) || 210;
    const labelH = parseFloat(document.getElementById('labelH').value) || 25.4;
       const cols = parseInt(document.getElementById('cols').value) || 1;
    const rows = parseInt(document.getElementById('rows').value) || 1;
    const padX = parseFloat(document.getElementById('padX').value) || 0;
    const fontSize = parseFloat(document.getElementById('fontSize').value) || 12;
    const rotate = document.getElementById('rotateText').checked;

    let styleTag = document.getElementById('dynamic-page-style');
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = 'dynamic-page-style';
      document.head.appendChild(styleTag);
    }
    styleTag.innerHTML = '@page { size: ' + pageW + 'mm ' + pageH + 'mm; margin: 0; }';

    let allLabels = [];
    batches.forEach(function(b) {
      for (let i = 0; i < b.count; i++) {
        allLabels.push(b.text);
      }
    });

    const labelsPerSheet = cols * rows;
    const totalSheets = Math.max(1, Math.ceil(allLabels.length / labelsPerSheet));
    const previewArea = document.getElementById('previewArea');
    previewArea.innerHTML = '';

    for (let s = 0; s < totalSheets; s++) {
      const sheet = document.createElement('div');
      sheet.className = 'sheet' + (rotate ? ' rotate-90' : '');
      sheet.style.width = pageW + 'mm';
      sheet.style.height = pageH + 'mm';
      sheet.style.paddingTop = marginTop + 'mm';
      sheet.style.paddingLeft = marginLeft + 'mm';
      sheet.style.gridTemplateColumns = 'repeat(' + cols + ', ' + labelW + 'mm)';
      sheet.style.gridTemplateRows = 'repeat(' + rows + ', ' + labelH + 'mm)';

      for (let i = 0; i < labelsPerSheet; i++) {
        const labelIndex = s * labelsPerSheet + i;
        const cell = document.createElement('div');
        cell.className = 'label-cell';
        cell.style.width = labelW + 'mm';
        cell.style.height = labelH + 'mm';
        cell.style.padding = '1mm ' + padX + 'mm';
        cell.style.fontSize = fontSize + 'pt';
        
        if (labelIndex < allLabels.length) {
          const span = document.createElement('span');
          span.className = 'label-text';
          span.textContent = allLabels[labelIndex];
          cell.appendChild(span);
        }
        sheet.appendChild(cell);
      }
      previewArea.appendChild(sheet);
    }
  }

  document.getElementById('btnPreset1').onclick = function() { setPreset(210, 297, 210, 25.4, 1, 11, 25, 12, false); };
  document.getElementById('btnPreset2').onclick = function() { setPreset(210, 297, 210, 19.1, 1, 15, 35, 11, false); };
  document.getElementById('btnPreset3').onclick = function() { setPreset(100, 250, 25, 250, 4, 1, 2, 12, true); };

  document.getElementById('btnAdd').onclick = function() {
    const text = document.getElementById('newText').value.trim();
    const count = parseInt(document.getElementById('newCount').value) || 1;
    if (!text) return;
    batches.push({ text: text, count: count });
    document.getElementById('newText').value = '';
    savetomemory();
    updateBatchUI();
    renderPreview();
  };

  document.getElementById('btnClear').onclick = function() {
    batches = [];
    savetomemory();
    updateBatchUI();
    renderPreview();
  };

  document.getElementById('btnPrint').onclick = function() {
    window.print();
  };

  const inputs = ['pageW', 'pageH', 'marginTop', 'marginLeft', 'labelW', 'labelH', 'cols', 'rows', 'padX', 'fontSize', 'rotateText'];
  inputs.forEach(function(id) {
    document.getElementById(id).addEventListener('input', renderPreview);
    document.getElementById(id).addEventListener('change', renderPreview);
  });

  updateBatchUI();
  renderPreview();