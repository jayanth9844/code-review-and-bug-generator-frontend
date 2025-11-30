// Quick test script to check CORS from Node.js
const testBackend = async () => {
    const API_BASE = 'https://code-review-and-bug-generator-backend-2.onrender.com';

    console.log('Testing backend connectivity...\n');

    // Test 1: Health check
    console.log('1. Testing /health endpoint...');
    try {
        const healthResponse = await fetch(`${API_BASE}/health`);
        const healthData = await healthResponse.json();
        console.log('✅ Health check:', healthData);
        console.log('CORS headers:', healthResponse.headers.get('access-control-allow-origin'));
    } catch (error) {
        console.log('❌ Health check failed:', error.message);
    }

    console.log('\n2. Testing /api/analyze-code endpoint...');
    try {
        const analyzeResponse = await fetch(`${API_BASE}/api/analyze-code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                code: 'def divide(a, b):\n    return a / b',
                api_key: null
            })
        });
        const analyzeData = await analyzeResponse.json();
        console.log('✅ Analyze endpoint response:', analyzeData);
        console.log('CORS headers:', analyzeResponse.headers.get('access-control-allow-origin'));
    } catch (error) {
        console.log('❌ Analyze endpoint failed:', error.message);
    }
};

testBackend();
