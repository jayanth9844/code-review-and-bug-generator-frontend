import {
    AnalyzeCodeRequest,
    AnalyzeCodeResponse,
    InjectBugsRequest,
    InjectBugsResponse,
    CodeMetricsRequest,
    CodeMetricsResponse,
    CodeInputRequest,
    CodeInputResponse,
    HealthCheckResponse,
} from '@/types/api.types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://code-review-and-bug-generator-backend-2.onrender.com';

// Helper function for fetch with timeout
async function fetchWithTimeout(url: string, options: RequestInit, timeout = 60000): Promise<Response> {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            ...options,
            signal: controller.signal,
        });
        clearTimeout(id);
        return response;
    } catch (error) {
        clearTimeout(id);
        throw error;
    }
}

// Analyze Code
export async function analyzeCode(request: AnalyzeCodeRequest): Promise<AnalyzeCodeResponse> {
    try {
        const response = await fetchWithTimeout(
            `${API_BASE_URL}/api/analyze-code`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error analyzing code:', error);
        return {
            status: 'error',
            issues: [],
            total_issues: 0,
            error_message: error instanceof Error ? error.message : 'Network error occurred',
        };
    }
}

// Inject Bugs
export async function injectBugs(request: InjectBugsRequest): Promise<InjectBugsResponse> {
    try {
        const response = await fetchWithTimeout(
            `${API_BASE_URL}/api/inject-bugs`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error injecting bugs:', error);
        return {
            status: 'error',
            buggy_code: '',
            bugs_injected: [],
            total_bugs_injected: 0,
            error_message: error instanceof Error ? error.message : 'Network error occurred',
        };
    }
}

// Get Code Metrics
export async function getCodeMetrics(request: CodeMetricsRequest): Promise<CodeMetricsResponse> {
    try {
        const response = await fetchWithTimeout(
            `${API_BASE_URL}/api/code-metrics`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error getting metrics:', error);
        return {
            status: 'error',
            summary_metrics: {
                code_quality_score: 0,
                security_rating: 0,
                bug_density: 0,
                critical_issue_count: 0,
            },
            issue_distribution: {
                security_vulnerabilities: 0,
                code_smells: 0,
                best_practices: 0,
                performance_issues: 0,
            },
            error_message: error instanceof Error ? error.message : 'Network error occurred',
        };
    }
}

// Store Code Input
export async function storeCode(request: CodeInputRequest): Promise<CodeInputResponse> {
    try {
        const response = await fetchWithTimeout(
            `${API_BASE_URL}/api/code-input`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(request),
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error storing code:', error);
        return {
            status: 'error',
            message: error instanceof Error ? error.message : 'Network error occurred',
            snippets_loaded: 0,
        };
    }
}

// Health Check
export async function healthCheck(): Promise<HealthCheckResponse> {
    try {
        const response = await fetchWithTimeout(
            `${API_BASE_URL}/health`,
            {
                method: 'GET',
            },
            5000 // Shorter timeout for health check
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Health check failed:', error);
        return {
            status: 'error',
            service: 'code-analyzer',
        };
    }
}
