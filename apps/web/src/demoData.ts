import type {
  AdminUser,
  AuditLog,
  AuthConfig,
  AuthResponse,
  Candidate,
  CandidateDocumentUpload,
  CandidateFilterOptions,
  CandidateListResponse,
  CandidateNote,
  DataQualityReport,
  DailySyncSummary,
  JobCvReport,
  JobListResponse,
  JobSummary,
  PortalConnection,
  PortalProbeResult,
  SyncRun
} from "./types.js";

const clock = new Date();
const now = clock.toISOString();

function sampleDate(daysAgo: number, hour = 0, minutes = 0) {
  const d = new Date(clock);
  d.setDate(clock.getDate() - daysAgo);
  d.setHours(hour, minutes, 0, 0);
  // Today's applications shouldn't appear before the simulated interview time.
  return (daysAgo === 0 && d > clock ? clock : d).toISOString();
}

export const demoAuthConfig: AuthConfig = {
  allowPublicRegistration: false
};

export const demoAuthResponse: AuthResponse = {
  token: "preview-token",
  user: {
    id: "user-admin",
    email: "admin@example.test",
    name: "Admin CRM",
    role: "ADMIN"
  }
};

const companies = [
  { id: "company-vector", name: "Vector Sales" },
  { id: "company-nova", name: "Nova Contact" },
  { id: "company-north", name: "North Services" },
  { id: "company-delta", name: "Delta Support" },
  { id: "company-sigma", name: "Sigma Office" }
];

const owners = [
  { id: "user-admin", name: "Admin CRM", email: "admin@example.test" },
  { id: "user-ops", name: "Opiekun CRM", email: "opiekun@example.test" }
];

const rawColumns = [
  "Firma",
  "Stanowisko",
  "Doswiadczenie",
  "Sektor",
  "Zrodlo",
  "Notatka AI"
];

const regionByCity: Record<string, string> = {
  Warszawa: "mazowieckie", Kraków: "małopolskie", Poznań: "wielkopolskie", Gdańsk: "pomorskie", Toruń: "kujawsko-pomorskie"
};
const demoCities = Object.keys(regionByCity);
const demoVoivodeships = Object.values(regionByCity);
let candidates: Candidate[] = [
  candidate({
    id: "cand-001",
    applicationId: "app-001",
    fullName: "Anna Nowak",
    email: "anna.nowak@example.test",
    phone: "000 100 200",
    city: "Warszawa",
    companyId: "company-nova",
    companyName: "Nova Contact",
    jobId: "job-001",
    jobTitle: "Lider zespołu obsługi klienta",
    source: "OLX",
    status: "Nowy",
    stage: "Nowy",
    ownerId: "user-admin",
    ownerName: "Admin CRM",
    aiScore: 84,
    aiNote: "Doświadczenie w prowadzeniu małego zespołu, obsłudze klienta i raportowaniu zmian.",
    appliedAt: sampleDate(4, 8, 20),
    documents: [document("doc-001", "anna-nowak-cv.pdf")],
    rawFields: {
      Firma: "Nova Contact",
      Stanowisko: "Lider zespołu obsługi klienta",
      Doswiadczenie: "call center, zespol, raporty",
      Sektor: "obsluga klienta",
      Zrodlo: "OLX",
      "Notatka AI": "Dobry kandydat do rozmowy."
    }
  }),
  candidate({
    id: "cand-002",
    applicationId: "app-002",
    fullName: "Oliwia Szymańska",
    email: "oliwia.szymanska@example.test",
    phone: "000 200 300",
    city: "Kraków",
    companyId: "company-vector",
    companyName: "Vector Sales",
    jobId: "job-002",
    jobTitle: "Specjalista ds. sprzedaży",
    source: "PRACUJ",
    status: "Kontakt",
    stage: "Rozmowa",
    ownerId: "user-ops",
    ownerName: "Opiekun CRM",
    aiScore: 76,
    aiNote: "Doświadczenie w sprzedaży i obsłudze klienta.",
    appliedAt: sampleDate(4, 9, 40),
    documents: [document("doc-002", "oliwia-szymanska-cv.pdf")],
    rawFields: {
      Firma: "Vector Sales",
      Stanowisko: "Specjalista ds. sprzedaży",
      Doswiadczenie: "sprzedaz, CRM, obsluga klienta",
      Sektor: "sprzedaz",
      Zrodlo: "Pracuj.pl",
      "Notatka AI": "Warto sprawdzic dyspozycyjnosc."
    }
  }),
  candidate({
    id: "cand-003",
    applicationId: "app-003",
    fullName: "Wiktoria Malinowska",
    email: "wiktoria.malinowska@example.test",
    phone: "000 300 400",
    city: "Poznań",
    companyId: "company-north",
    companyName: "North Services",
    jobId: "job-003",
    jobTitle: "Konsultantka klienta",
    source: "CSV",
    status: "Rozmowa",
    stage: "Oferta",
    ownerId: "user-admin",
    ownerName: "Admin CRM",
    aiScore: 91,
    aiNote: "Doświadczenie w obsłudze zamówień przez telefon i czat.",
    appliedAt: sampleDate(3, 11, 15),
    documents: [document("doc-003", "wiktoria-malinowska-cv.pdf")],
    rawFields: {
      Firma: "North Services",
      Stanowisko: "Konsultantka klienta",
      Doswiadczenie: "telefon, CRM, targets",
      Sektor: "B2B",
      Zrodlo: "CSV",
      "Notatka AI": "Najwyzszy scoring w aktualnym zestawie."
    }
  }),
  candidate({
    id: "cand-004",
    applicationId: "app-004",
    fullName: "Kamil Zielinski",
    email: "kamil.zielinski@example.test",
    phone: "000 400 500",
    city: "Gdańsk",
    companyId: "company-vector",
    companyName: "Vector Sales",
    jobId: "job-002",
    jobTitle: "Specjalista ds. sprzedaży",
    source: "MANUAL",
    status: "Nowy",
    stage: "Nowy",
    ownerId: "user-ops",
    ownerName: "Opiekun CRM",
    aiScore: 68,
    aiNote: "Rekord dodany recznie, bez automatycznej analizy dokumentu.",
    appliedAt: sampleDate(2, 13, 10),
    documents: [],
    rawFields: {
      Firma: "Vector Sales",
      Stanowisko: "Specjalista ds. sprzedaży",
      Doswiadczenie: "kontakt z klientem",
      Sektor: "sprzedaz",
      Zrodlo: "Manual",
      "Notatka AI": "Brak CV - rekord uzupelniony recznie."
    }
  }),
  candidate({
    id: "cand-005",
    applicationId: "app-005",
    fullName: "Marta Gołębiowska",
    email: "marta.golebiowska@example.test",
    phone: "000 500 600",
    city: "Toruń",
    companyId: "company-nova",
    companyName: "Nova Contact",
    jobId: "job-001",
    jobTitle: "Lider zespołu obsługi klienta",
    source: "OLX",
    status: "Wykluczony",
    stage: "Czarna lista",
    ownerId: "user-admin",
    ownerName: "Admin CRM",
    aiScore: 20,
    aiNote: "Przyklad rekordu wykluczonego z glownej listy.",
    appliedAt: sampleDate(5, 7, 30),
    isBlacklisted: true,
    blacklistedAt: sampleDate(1, 12, 0),
    blacklistedByName: "Admin CRM",
    blacklistReason: "Przykladowy powod wykluczenia",
    documents: [document("doc-005", "marta-golebiowska-cv.pdf")],
    rawFields: {
      Firma: "Nova Contact",
      Stanowisko: "Lider zespołu obsługi klienta",
      Doswiadczenie: "rekord wykluczony",
      Sektor: "obsluga klienta",
      Zrodlo: "OLX",
      "Notatka AI": "Rekord celowo na czarnej liscie."
    }
  })
];

let auditLogs: AuditLog[] = [
  audit("audit-001", "app-003", "status", "Kontakt", "Rozmowa"),
  audit("audit-002", "app-002", "ownerId", "Admin CRM", "Opiekun CRM")
];

let notes: Record<string, CandidateNote[]> = {
  "app-003": [
    {
      id: "note-001",
      body: "Umowic rozmowe kwalifikacyjna i sprawdzic doswiadczenie w pracy na celach.",
      authorName: "Admin CRM",
      createdAt: now
    }
  ]
};

export function demoLogin(): AuthResponse {
  return demoAuthResponse;
}

export function demoMe() {
  return { user: demoAuthResponse.user };
}

export function demoAdminUsers(): AdminUser[] {
  return owners.map((owner, index) => ({
    ...owner,
    role: index === 0 ? "ADMIN" : "RECRUITER",
    createdAt: sampleDate(35, 8, 0),
    updatedAt: now,
    ownedApplications: candidates.filter((item) => item.ownerId === owner.id).length,
    auditLogs: auditLogs.length,
    notes: Object.values(notes).flat().length
  }));
}

export function demoCandidates(filters: Record<string, string>, options: { page?: number; pageSize?: number } = {}): CandidateListResponse {
  const blacklistOnly = filters.blacklist === "only";
  const q = (filters.q ?? "").trim().toLocaleLowerCase("pl-PL");
  let data = candidates.filter((item) => blacklistOnly ? item.isBlacklisted : !item.isBlacklisted);

  if (q) {
    data = data.filter((item) => [
      item.fullName,
      item.email,
      item.phone,
      item.city,
      item.companyName,
      item.jobTitle,
      item.aiNote,
      ...Object.values(item.rawFields)
    ].filter(Boolean).join(" ").toLocaleLowerCase("pl-PL").includes(q));
  }
  if (filters.companyId) data = data.filter((item) => item.companyId === filters.companyId);
  if (filters.jobId) data = data.filter((item) => item.jobId === filters.jobId);
  if (filters.jobTitle) data = data.filter((item) => item.jobTitle === filters.jobTitle);
  if (filters.source) data = data.filter((item) => item.source === filters.source);
  if (filters.status) data = data.filter((item) => item.status === filters.status);
  if (filters.city) data = data.filter((item) => item.city === filters.city);
  if (filters.ownerId) data = data.filter((item) => item.ownerId === filters.ownerId);
  if (filters.voivodeship) data = data.filter(item => regionByCity[item.city ?? ""] === filters.voivodeship);
  if (filters.appliedFrom || filters.appliedTo) data = data.filter(item => {
    if (!item.appliedAt) return false;
    const day = new Date(item.appliedAt).toLocaleDateString("sv-SE");
    return (!filters.appliedFrom || day >= filters.appliedFrom) && (!filters.appliedTo || day <= filters.appliedTo);
  });
  if (filters.hasCv === "1") data = data.filter((item) => item.documents.length > 0);

  const page = options.page ?? 1;
  const pageSize = options.pageSize ?? 50;
  const offset = (page - 1) * pageSize;
  const paged = data.slice(offset, offset + pageSize);

  return {
    data: paged,
    meta: {
      total: data.length,
      returned: paged.length,
      limit: pageSize,
      page,
      pageSize,
      pageCount: Math.max(1, Math.ceil(data.length / pageSize)),
      sourceCounts: countBy(data.map((item) => item.source)),
      newCount: data.filter((item) => item.status === "Nowy").length,
      rawColumns
    }
  };
}

export function demoFilterOptions(): CandidateFilterOptions {
  return {
    companies,
    companyFilters: companies,
    jobs: demoJobs().data.map((job) => ({
      id: job.id,
      title: job.title,
      city: job.city,
      source: job.source,
      portalJobId: job.portalJobId,
      sourceFile: job.sourceFile,
      sourceSheet: job.sourceSheet,
      listingTitles: job.listingTitles,
      companyName: job.companyName
    })),
    jobTitles: demoJobs().data.map((job) => ({ value: job.title, label: job.title })),
    users: owners,
    statuses: ["Nowy", "Kontakt", "Rozmowa", "Oferta", "Wykluczony"],
    stages: ["Nowy", "Weryfikacja", "Rozmowa", "Oferta", "Czarna lista"],
    cities: demoCities,
    voivodeships: demoVoivodeships
  };
}

export function demoJobs(): JobListResponse {
  const jobs: JobSummary[] = [
    job("job-001", "Lider zespołu obsługi klienta", "Warszawa", "OLX", "Nova Contact"),
    job("job-002", "Specjalista ds. sprzedaży", "Kraków", "PRACUJ", "Vector Sales"),
    job("job-003", "Konsultantka klienta", "Poznań", "CSV", "North Services")
  ];
  return {
    data: jobs,
    meta: {
      totalApplications: candidates.length,
      unassignedApplications: candidates.filter((item) => !item.jobId).length
    }
  };
}

export function demoUpdateApplication(applicationId: string, payload: Record<string, unknown>) {
  candidates = candidates.map((item) => item.applicationId === applicationId ? { ...item, ...payload } as Candidate : item);
  Object.entries(payload).forEach(([fieldName, nextValue]) => {
    auditLogs.unshift(audit(`audit-${Date.now()}-${fieldName}`, applicationId, fieldName, null, String(nextValue ?? "")));
  });
  return { data: candidates.find((item) => item.applicationId === applicationId) };
}

export function demoAudit(applicationId?: string): AuditLog[] {
  return applicationId
    ? auditLogs.filter((entry) => entry.entityId === applicationId)
    : auditLogs;
}

export function demoNotes(applicationId: string): CandidateNote[] {
  return notes[applicationId] ?? [];
}

export function demoAddNote(applicationId: string, body: string): CandidateNote {
  const note = {
    id: `note-${Date.now()}`,
    body,
    authorName: "Admin CRM",
    createdAt: new Date().toISOString()
  };
  notes[applicationId] = [note, ...(notes[applicationId] ?? [])];
  return note;
}

export function demoDocumentUpload(file: File): CandidateDocumentUpload {
  return {
    id: `doc-${Date.now()}`,
    fileName: file.name,
    mimeType: file.type || "application/pdf",
    storageKey: null,
    checksum: null,
    extractedChars: 1240,
    extractedEmail: "kandydat@example.test",
    extractedPhone: "000 000 000",
    aiNote: "Dokument zostal przyjety bez zapisu do realnego storage.",
    keywords: ["CV", "CRM", "rekrutacja"]
  };
}

export function demoDataQuality(): DataQualityReport {
  return {
    totals: {
      applications: candidates.length,
      candidates: candidates.length,
      applicationsWithoutJob: candidates.filter((item) => !item.jobId).length,
      applicationsWithoutSourceExternalId: 1,
      suspectedDuplicateGroups: 1,
      multiApplicationCandidates: 1,
      sharedContactGroups: 0
    },
    suspectedDuplicateApplications: [{
      key: "anna-nowak",
      candidateId: "cand-001",
      candidateName: "Anna Nowak",
      email: "anna.nowak@example.test",
      phone: "000 100 200",
      source: "OLX",
      sourceExternalId: "olx-preview-001",
      jobId: "job-001",
      jobTitle: "Lider zespołu obsługi klienta",
      companyName: "Nova Contact",
      count: 2,
      latestAppliedAt: sampleDate(4, 8, 20),
      applicationIds: ["app-001"]
    }],
    multiApplicationCandidates: [{
      candidateId: "cand-001",
      candidateName: "Anna Nowak",
      email: "anna.nowak@example.test",
      phone: "000 100 200",
      applicationCount: 2,
      distinctJobs: 2,
      distinctSources: 1,
      latestAppliedAt: sampleDate(4, 8, 20),
      jobs: ["Lider zespołu obsługi klienta", "Specjalista ds. sprzedaży"]
    }],
    sharedContactCandidates: []
  };
}

export const demoManagerReport: JobCvReport = {
  generatedAt: now,
  jobTitle: "Lider zespołu obsługi klienta",
  totalCv: 4,
  uniqueCv: 3,
  duplicateCvSkipped: 1,
  renewableEnergyUniqueCv: 1,
  renewableEnergyShare: 33,
  bySource: [{ label: "OLX", count: 2 }, { label: "Pracuj.pl", count: 1 }],
  byCompany: [{ label: "Nova Contact", count: 2 }, { label: "Vector Sales", count: 1 }],
  summary: "System porzadkuje CV, statusy, zrodla i notatki AI w jednym panelu.",
  methodology: ["Zliczenie rekordow z CV", "Usuniecie duplikatow", "Podzial wedlug zrodla i firmy"]
};

export const demoDailySyncSummary: DailySyncSummary = {
  generatedAt: now,
  window: {
    start: sampleDate(0, 0, 0),
    endExclusive: sampleDate(-1, 0, 0),
    lookbackDays: 1
  },
  totals: {
    applications: 5,
    withOpenableCv: 4,
    withoutOpenableCv: 1,
    withReadableText: 4,
    withAiNote: 5,
    openableWithoutAiNote: 0
  },
  bySourceCompany: [{ source: "OLX", companyName: "Nova Contact", count: 2 }],
  bySource: [{ source: "OLX", label: "OLX", count: 2 }, { source: "PRACUJ", label: "Pracuj.pl", count: 1 }],
  sources: [],
  toast: {
    kind: "success",
    title: "Synchronizacja gotowa",
    body: "Przykladowe dane zostaly zaladowane bez laczenia z portalami."
  }
};

export function demoPortalConnections(): PortalConnection[] {
  return [
    portalConnection("conn-olx", "OLX", "OLX - konto rekrutacyjne"),
    portalConnection("conn-pracuj", "PRACUJ", "Pracuj.pl - konto rekrutacyjne")
  ];
}

export function demoSyncRuns(): SyncRun[] {
  return [
    syncRun("sync-001", "conn-olx", "OLX", "success", 3, 1, 0),
    syncRun("sync-002", "conn-pracuj", "PRACUJ", "success", 2, 0, 0)
  ];
}

export function demoStartSync(connectionId: string): SyncRun {
  return syncRun(`sync-${Date.now()}`, connectionId, connectionId.includes("pracuj") ? "PRACUJ" : "OLX", "success", 2, 0, 0);
}

export function demoProbe(connectionId: string): PortalProbeResult {
  return {
    connectionId,
    source: connectionId.includes("pracuj") ? "PRACUJ" : "OLX",
    adapterName: "Adapter portalu",
    jobsSeen: 2,
    jobSampleCount: 1,
    jobSamples: [{
      portalJobId: "job-preview",
      title: "Lider zespołu obsługi klienta",
      city: "Warszawa",
      companyName: "Nova Contact",
      url: "https://example.test/job/rekrutacja",
      rawFieldKeys: ["title", "city", "company"],
      missing: []
    }],
    applicationsSeen: 3,
    sampleCount: 1,
    nextCursor: null,
    quality: {
      readyForImport: true,
      samplesChecked: 1,
      samplesWithExternalId: 1,
      samplesWithPortalJobId: 1,
      samplesWithDocumentUrl: 1,
      samplesWithContact: 1,
      warnings: []
    },
    samples: [{
      fullName: "Anna Nowak",
      email: "anna.nowak@example.test",
      phone: "000 100 200",
      city: "Warszawa",
      companyName: "Nova Contact",
      jobTitle: "Lider zespołu obsługi klienta",
      status: "Nowy",
      stage: "Nowy",
      appliedAt: sampleDate(4, 8, 20),
      sourceExternalId: "olx-preview-001",
      portalJobId: "job-preview",
      documentName: "anna-nowak-cv.pdf",
      hasDocumentUrl: true,
      rawFieldKeys: ["name", "email", "phone", "city"],
      missing: []
    }]
  };
}

function candidate(input: Omit<Candidate, "applicationHistory" | "customFields"> & {
  applicationHistory?: Candidate["applicationHistory"];
  customFields?: Record<string, string>;
}): Candidate {
  return {
    ...input,
    applicationHistory: input.applicationHistory ?? [],
    customFields: input.customFields ?? {}
  };
}

function document(id: string, fileName: string) {
  return {
    id,
    fileName,
    mimeType: "application/pdf",
    storageKey: null,
    externalUrl: null,
    downloadUrl: `/api/documents/${id}/download`,
    createdAt: now
  };
}

function job(id: string, title: string, city: string, source: JobSummary["source"], companyName: string): JobSummary {
  const jobCandidates = candidates.filter((item) => item.jobId === id);
  return {
    id,
    title,
    city,
    source,
    portalJobId: `portal-${id}`,
    url: "https://example.test/job",
    sourceFile: null,
    sourceSheet: null,
    listingTitles: [title],
    companyName,
    applicationsCount: jobCandidates.length,
    latestApplicationAt: jobCandidates[0]?.appliedAt ?? null,
    latestApplications: jobCandidates.slice(0, 3).map((item) => ({
      id: item.applicationId,
      candidateId: item.id,
      candidateName: item.fullName,
      candidateCity: item.city,
      status: item.status,
      stage: item.stage,
      appliedAt: item.appliedAt ?? now
    })),
    statusCounts: countBy(jobCandidates.map((item) => item.status ?? "Brak")),
    stageCounts: countBy(jobCandidates.map((item) => item.stage ?? "Brak")),
    createdAt: sampleDate(11, 8, 0),
    updatedAt: now
  };
}

function audit(id: string, applicationId: string, fieldName: string, previousValue: string | null, nextValue: string | null): AuditLog {
  return {
    id,
    userId: "user-admin",
    userName: "Admin CRM",
    userEmail: "admin@example.test",
    entityType: "Application",
    entityId: applicationId,
    fieldName,
    previousValue,
    nextValue,
    createdAt: now
  };
}

function portalConnection(id: string, source: "PRACUJ" | "OLX", name: string): PortalConnection {
  return {
    id,
    source,
    name,
    companyName: source === "OLX" ? "Nova Contact" : "Vector Sales",
    accountEmail: "kontakt@example.test",
    panelSyncEnabled: true,
    panelProfileDir: null,
    panelLastImportedAt: now,
    panelLastStatus: "Gotowe",
    apiUrl: null,
    jobsApiUrl: null,
    clientId: null,
    hasClientSecret: false,
    hasAccessToken: false,
    hasRefreshToken: false,
    hasWebhookSecret: false,
    enabled: true,
    lastCursor: null,
    jobsLastCursor: null,
    createdAt: now,
    updatedAt: now
  };
}

function syncRun(
  id: string,
  connectionId: string | null,
  source: string,
  status: string,
  imported: number,
  updated: number,
  failed: number
): SyncRun {
  return {
    id,
    connectionId,
    connectionName: connectionId,
    source,
    status,
    imported,
    updated,
    failed,
    message: "Synchronizacja zakonczona - dane testowe bez polaczenia z portalem",
    startedAt: now,
    finishedAt: now,
    createdAt: now
  };
}

function countBy(values: Array<string | null | undefined>) {
  return values.reduce<Record<string, number>>((acc, value) => {
    const key = value || "Brak";
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});
}
