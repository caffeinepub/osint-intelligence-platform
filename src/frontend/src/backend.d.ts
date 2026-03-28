import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ReportId = bigint;
export type Time = bigint;
export interface Report {
    moduleName: string;
    createdAt: Time;
    queryString: string;
    resultSummary: string;
}
export type InvestigationId = bigint;
export interface QueryHistory {
    queryText: string;
    moduleName: string;
    timestamp: Time;
}
export interface Investigation {
    title: string;
    createdAt: Time;
    target: string;
    notes: string;
}
export interface backendInterface {
    addQueryHistory(moduleName: string, queryText: string): Promise<void>;
    createInvestigation(title: string, notes: string, target: string): Promise<InvestigationId>;
    createReport(moduleName: string, queryString: string, resultSummary: string): Promise<ReportId>;
    deleteInvestigation(id: InvestigationId): Promise<void>;
    deleteReport(id: ReportId): Promise<void>;
    getAllInvestigations(): Promise<Array<Investigation>>;
    getAllQueryHistory(): Promise<Array<QueryHistory>>;
    getAllReports(): Promise<Array<Report>>;
    getInvestigation(id: InvestigationId): Promise<Investigation>;
    getReport(id: ReportId): Promise<Report>;
    updateInvestigation(id: InvestigationId, title: string, notes: string, target: string): Promise<void>;
    updateReport(id: ReportId, moduleName: string, queryString: string, resultSummary: string): Promise<void>;
}
