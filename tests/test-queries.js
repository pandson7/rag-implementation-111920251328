const API_URL = 'https://7z9raveuma.execute-api.us-east-1.amazonaws.com/prod';

const testQueries = [
  {
    type: 'broad_conceptual',
    query: 'What are the key principles of SaaS architecture?',
    description: 'Testing broad conceptual understanding'
  },
  {
    type: 'specific_detail',
    query: 'What is the role of the onboarding service in SaaS?',
    description: 'Testing specific detail extraction'
  },
  {
    type: 'technical_pattern',
    query: 'How does multi-tenancy work in SaaS applications?',
    description: 'Testing technical pattern understanding'
  },
  {
    type: 'business_model',
    query: 'What are the business objectives of adopting SaaS?',
    description: 'Testing business model comprehension'
  },
  {
    type: 'operational',
    query: 'What shared services are mentioned for SaaS environments?',
    description: 'Testing operational details extraction'
  }
];

async function testQuery(queryObj) {
  console.log(`\n=== Testing: ${queryObj.description} ===`);
  console.log(`Query: ${queryObj.query}`);
  
  try {
    const response = await fetch(`${API_URL}/api/query`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: queryObj.query }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    console.log(`\nAnswer Length: ${data.answer.length} characters`);
    console.log(`Sources Found: ${data.sources.length}`);
    console.log(`\nAnswer Preview: ${data.answer.substring(0, 200)}...`);
    
    if (data.sources.length > 0) {
      console.log(`\nSource Titles: ${data.sources.map(s => s.title).join(', ')}`);
    }
    
    return {
      success: true,
      query: queryObj.query,
      answerLength: data.answer.length,
      sourcesCount: data.sources.length,
      hasComprehensiveAnswer: data.answer.length > 500
    };
    
  } catch (error) {
    console.error(`Error: ${error.message}`);
    return {
      success: false,
      query: queryObj.query,
      error: error.message
    };
  }
}

async function runAllTests() {
  console.log('Starting RAG Implementation Validation Tests...\n');
  
  const results = [];
  
  for (const query of testQueries) {
    const result = await testQuery(query);
    results.push(result);
    
    // Wait between requests to avoid overwhelming the API
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  
  console.log('\n=== TEST SUMMARY ===');
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  console.log(`Total Tests: ${results.length}`);
  console.log(`Successful: ${successful.length}`);
  console.log(`Failed: ${failed.length}`);
  
  if (successful.length > 0) {
    const avgAnswerLength = successful.reduce((sum, r) => sum + r.answerLength, 0) / successful.length;
    const avgSourcesCount = successful.reduce((sum, r) => sum + r.sourcesCount, 0) / successful.length;
    const comprehensiveAnswers = successful.filter(r => r.hasComprehensiveAnswer).length;
    
    console.log(`\nAverage Answer Length: ${Math.round(avgAnswerLength)} characters`);
    console.log(`Average Sources per Query: ${avgSourcesCount.toFixed(1)}`);
    console.log(`Comprehensive Answers (>500 chars): ${comprehensiveAnswers}/${successful.length}`);
  }
  
  if (failed.length > 0) {
    console.log('\nFailed Tests:');
    failed.forEach(f => console.log(`- ${f.query}: ${f.error}`));
  }
  
  const allTestsPassed = failed.length === 0 && successful.length === testQueries.length;
  console.log(`\n=== VALIDATION ${allTestsPassed ? 'PASSED' : 'FAILED'} ===`);
  
  return allTestsPassed;
}

// Run tests if this file is executed directly
if (typeof require !== 'undefined' && require.main === module) {
  runAllTests().then(success => {
    process.exit(success ? 0 : 1);
  });
}

module.exports = { testQueries, testQuery, runAllTests };
