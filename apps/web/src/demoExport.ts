import { strToU8, zipSync } from "fflate";
import type { Candidate } from "./types.js";

export async function samplePdf(path: string) {
  const match = /^\/api\/documents\/(doc-00[1235])\/download$/.exec(path);
  if (!match) throw new Error("Ten dokument nie jest dostępny w wersji demo.");
  const response = await fetch("/demo/" + match[1] + ".pdf");
  if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
    throw new Error("Brak przykładowego dokumentu.");
  }
  return response.blob();
}

function csvCell(value: string) {
  const text = /^[\s]*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + text.replace(/"/g, '""') + '"';
}

export async function sampleArchive(candidates: Candidate[], format: "csv" | "xlsx") {
  const files: Record<string, Uint8Array> = {};
  const rows = [["Kandydat (demo)", "Miasto", "Stanowisko", "Status", "Źródło", "Data", "CV"]];
  for (const candidate of candidates) {
    const url = candidate.documents[0]?.downloadUrl;
    const id = url?.match(/^\/api\/documents\/(doc-00[1235])\/download$/)?.[1];
    const filename = id ? "CV/" + id + ".pdf" : "";
    if (filename && url) files[filename] = new Uint8Array(await (await samplePdf(url)).arrayBuffer());
    rows.push([candidate.fullName ?? "", candidate.city ?? "", candidate.jobTitle ?? "",
      candidate.status ?? "", candidate.source, candidate.appliedAt ? new Date(candidate.appliedAt).toLocaleDateString("pl-PL") : "", filename]);
  }
  if (format === "csv") {
    files["kandydaci.csv"] = strToU8("\uFEFF" + rows.map(row => row.map(csvCell).join(";")).join("\r\n"));
  } else {
    const { default: writeXlsxFile } = await import("write-excel-file");
    const sheet = await writeXlsxFile(rows.map(row => row.map(value => ({ type: String, value }))), {
      sheet: "Dane przykładowe", columns: [28, 16, 36, 16, 16, 16, 24].map(width => ({width}))
    });
    files["kandydaci.xlsx"] = new Uint8Array(await sheet.arrayBuffer());
  }
  return new Blob([new Uint8Array(zipSync(files))], {type: "application/zip"});
}
