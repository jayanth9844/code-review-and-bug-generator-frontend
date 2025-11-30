// API Response Types

export interface CodeIssue {
    title: string;
    type: 'Bug' | 'Security' | 'Code Smell' | 'Best Practice';
    severity: 'Low' | 'Medium' | 'High' | 'Critical';
    lineNumber: number | null;
    description: string;
    suggestedFix: string;
}

export interface AnalyzeCodeResponse {
    status: 'success' | 'error';
    issues: CodeIssue[];
    total_issues: number;
    error_message: string | null;
}

export interface InjectedBug {
    type: string;
    line_number: number;
    description: string;
}

export interface InjectBugsResponse {
    status: 'success' | 'error';
    buggy_code: string;
    bugs_injected: InjectedBug[];
    total_bugs_injected: number;
    error_message: string | null;
}

export interface SummaryMetrics {
    code_quality_score: number;
    security_rating: number;
    bug_density: number;
    critical_issue_count: number;
}

export interface IssueDistribution {
    security_vulnerabilities: number;
    code_smells: number;
    best_practices: number;
    performance_issues: number;
}

export interface CodeMetricsResponse {
    status: 'success' | 'error';
    summary_metrics: SummaryMetrics;
    issue_distribution: IssueDistribution;
    error_message: string | null;
}

export interface CodeInputResponse {
    status: 'success' | 'error';
    message: string;
    snippets_loaded: number;
}

export interface HealthCheckResponse {
    status: 'ok' | 'error';
    service: string;
}

// Request Types
export interface AnalyzeCodeRequest {
    code?: string;
    api_key?: string | null;
}

export interface InjectBugsRequest {
    code?: string;
    bug_type?: string;
    severity_level?: number;
    num_bugs?: number;
    api_key?: string | null;
}

export interface CodeMetricsRequest {
    code?: string;
    api_key?: string | null;
}

export interface CodeInputRequest {
    code_snippets: string[];
}
