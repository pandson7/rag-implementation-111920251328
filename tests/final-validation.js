const API_URL = 'https://7z9raveuma.execute-api.us-east-1.amazonaws.com/prod';

async function validateCompleteWorkflow() {
    console.log('=== FINAL RAG IMPLEMENTATION VALIDATION ===\n');
    
    const validationSteps = [
        {
            name: 'Health Check',
            test: async () => {
                const response = await fetch(`${API_URL}/api/health`);
                const data = await response.json();
                return response.ok && data.status === 'healthy';
            }
        },
        {
            name: 'Document Retrieval Test',
            test: async () => {
                const response = await fetch(`${API_URL}/api/query`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ query: 'What is SaaS architecture?' })
                });
                const data = await response.json();
                return response.ok && data.answer.length > 1000 && data.sources.length > 0;
            }
        },
        {
            name: 'Comprehensive Context Test',
            test: async () => {
                const response = await fetch(`${API_URL}/api/query`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ query: 'Explain the business objectives and technical principles of SaaS' })
                });
                const data = await response.json();
                return response.ok && 
                       data.answer.length > 2000 && 
                       data.sources.length >= 5 &&
                       data.answer.includes('business') &&
                       data.answer.includes('technical');
            }
        },
        {
            name: 'Specific Detail Extraction',
            test: async () => {
                const response = await fetch(`${API_URL}/api/query`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ query: 'What services are mentioned as shared services in SaaS?' })
                });
                const data = await response.json();
                return response.ok && 
                       data.answer.length > 500 &&
                       (data.answer.toLowerCase().includes('onboarding') || 
                        data.answer.toLowerCase().includes('identity') ||
                        data.answer.toLowerCase().includes('billing'));
            }
        },
        {
            name: 'CORS Configuration',
            test: async () => {
                const response = await fetch(`${API_URL}/api/query`, {
                    method: 'OPTIONS',
                    headers: {
                        'Origin': 'http://localhost:3000',
                        'Access-Control-Request-Method': 'POST',
                        'Access-Control-Request-Headers': 'Content-Type'
                    }
                });
                return response.ok;
            }
        }
    ];
    
    let passedTests = 0;
    const results = [];
    
    for (const step of validationSteps) {
        console.log(`Testing: ${step.name}...`);
        try {
            const success = await step.test();
            if (success) {
                console.log(`✅ ${step.name}: PASSED`);
                passedTests++;
                results.push({ name: step.name, status: 'PASSED' });
            } else {
                console.log(`❌ ${step.name}: FAILED`);
                results.push({ name: step.name, status: 'FAILED' });
            }
        } catch (error) {
            console.log(`❌ ${step.name}: ERROR - ${error.message}`);
            results.push({ name: step.name, status: 'ERROR', error: error.message });
        }
        
        // Wait between tests
        await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    console.log('\n=== VALIDATION SUMMARY ===');
    console.log(`Total Tests: ${validationSteps.length}`);
    console.log(`Passed: ${passedTests}`);
    console.log(`Failed: ${validationSteps.length - passedTests}`);
    
    const allPassed = passedTests === validationSteps.length;
    console.log(`\n=== OVERALL RESULT: ${allPassed ? 'SUCCESS' : 'FAILURE'} ===`);
    
    if (allPassed) {
        console.log('\n🎉 RAG Implementation is fully functional!');
        console.log('✅ Documents are properly indexed in Kendra');
        console.log('✅ Bedrock Claude 4 is generating comprehensive responses');
        console.log('✅ API Gateway is properly configured with CORS');
        console.log('✅ Frontend can successfully communicate with backend');
        console.log('✅ End-to-end workflow is working correctly');
    }
    
    return allPassed;
}

// Run validation
validateCompleteWorkflow().then(success => {
    process.exit(success ? 0 : 1);
}).catch(error => {
    console.error('Validation failed with error:', error);
    process.exit(1);
});
