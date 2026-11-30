/* Browser-only Open XML export. Text is always literal, never a formula. */
function doubtsWorkbook(rows) {
  return reportWorkbook([{ name: "Dúvidas", rows }]);
}
function academicWorkbook({ participants, summary, themes }, generatedAt) {
  return reportWorkbook([
    { name: "Resumo", widths: [38, 32], filter: false, rows: [
      ["Indicador", "Valor"],
      ["Alunos participantes", participants],
      ["Atividades concluídas", summary.attempts],
      ["Aproveitamento geral", summary.total ? { value: summary.percent / 100, percent: true } : "Sem dados"],
      ["Questões avaliadas", summary.total],
      ["Respostas corretas", summary.correct],
      ["Gerado em", generatedAt],
      ["Critério", "Práticas e simulados objetivos concluídos por Alunos. PDFs sem questões objetivas não compõem a pontuação."]
    ] },
    { name: "Por tema", widths: [48, 16, 20, 24], rows: [
      ["Tema", "Acertos", "Questões avaliadas", "Aproveitamento"],
      ...themes.map(([theme, { correct, total }]) => [theme, correct, total, { value: correct / total, percent: true }])
    ] }
  ]);
}
function reportWorkbook(sheets) {
  const encoder = new TextEncoder();
  const xml = value => String(value ?? "").replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
  const rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const relationships = entries => `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${entries.map(([type, target], i) => `<Relationship Id="rId${i+1}" Type="${rel}/${type}" Target="${target}"/>`).join("")}</Relationships>`;
  const column = index => { let name = ""; for (let n = index + 1; n; n = Math.floor((n - 1) / 26)) name = String.fromCharCode(65 + (n - 1) % 26) + name; return name; };
  const files = {
    "[Content_Types].xml": `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`,
    "_rels/.rels": relationships([["officeDocument", "xl/workbook.xml"]]),
    "xl/workbook.xml": `<workbook xmlns="${main}" xmlns:r="${rel}"><sheets>${sheets.map((s, i) => `<sheet name="${xml(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets></workbook>`,
    "xl/_rels/workbook.xml.rels": relationships([...sheets.map((_, i) => ["worksheet", `worksheets/sheet${i+1}.xml`]), ["styles", "styles.xml"]]),
    "xl/styles.xml": `<styleSheet xmlns="${main}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF132190"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"><alignment vertical="top"/></xf><xf numFmtId="10" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"><alignment vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
  };
  sheets.forEach(({ rows, widths, filter = true }, sheetIndex) => {
    const count = Math.max(...rows.map(r => r.length));
    const sheet = rows.map((row, i) => `<row r="${i+1}"${i === 0 ? ' ht="32" customHeight="1"' : ""}>${row.map((v, j) => {
      const value = v && typeof v === "object" ? v.value : v;
      const numeric = typeof value === "number" && Number.isFinite(value);
      const style = i === 0 ? 1 : numeric ? (v?.percent ? 3 : 2) : 0;
      return `<c r="${column(j)}${i+1}" s="${style}"${numeric ? "" : ' t="inlineStr"'}>${numeric ? `<v>${value}</v>` : `<is><t xml:space="preserve">${xml(value)}</t></is>`}</c>`;
    }).join("")}</row>`).join("");
    const columns = Array.from({length:count}, (_,i) => `<col min="${i+1}" max="${i+1}" width="${widths?.[i] || 26}" customWidth="1"/>`).join("");
    files[`xl/worksheets/sheet${sheetIndex+1}.xml`] = `<worksheet xmlns="${main}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols>${columns}</cols><sheetData>${sheet}</sheetData>${filter ? `<autoFilter ref="A1:${column(count-1)}${rows.length}"/>` : ""}</worksheet>`;
  });
  // ZIP STORE headers use little-endian fields and CRC-32 for each XML part.
  const local = [], directory = [];
  let offset = 0, directorySize = 0;
  for (const [path, content] of Object.entries(files)) {
    const name = encoder.encode(path), data = encoder.encode(content);
    let crc = -1;
    for (const byte of data) {
      crc ^= byte;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
    }
    const header = new DataView(new ArrayBuffer(30));
    header.setUint32(0, 0x04034b50, true);
    header.setUint16(4, 20, true);
    header.setUint16(12, 33, true);
    header.setUint32(14, ~crc, true);
    header.setUint32(18, data.length, true);
    header.setUint32(22, data.length, true);
    header.setUint16(26, name.length, true);
    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    new Uint8Array(central.buffer, 6, 26).set(new Uint8Array(header.buffer, 4));
    central.setUint32(42, offset, true);
    local.push(header.buffer, name, data);
    directory.push(central.buffer, name);
    offset += 30 + name.length + data.length;
    directorySize += 46 + name.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, Object.keys(files).length, true);
  end.setUint16(10, Object.keys(files).length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...local, ...directory, end.buffer], {type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
