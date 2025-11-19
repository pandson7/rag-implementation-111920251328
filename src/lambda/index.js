const { KendraClient, RetrieveCommand } = require('@aws-sdk/client-kendra');
const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');

const kendra = new KendraClient({ region: process.env.AWS_REGION });
const bedrock = new BedrockRuntimeClient({ region: process.env.AWS_REGION });

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'OPTIONS,POST,GET',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod === 'GET' && event.path === '/api/health') {
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ status: 'healthy' })
    };
  }

  try {
    const { query } = JSON.parse(event.body);
    
    // Retrieve documents from Kendra
    const retrieveParams = {
      IndexId: process.env.KENDRA_INDEX_ID,
      QueryText: query,
      PageSize: 10
    };
    
    const retrieveResult = await kendra.send(new RetrieveCommand(retrieveParams));
    
    if (!retrieveResult.ResultItems || retrieveResult.ResultItems.length === 0) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          answer: 'No relevant information found in the documents.',
          sources: []
        })
      };
    }
    
    // Combine retrieved content
    const context = retrieveResult.ResultItems
      .map(item => item.Content)
      .join('\n\n');
    
    // Generate response with Bedrock
    const prompt = `Based on the following document content, please provide a comprehensive and detailed answer to the question: "${query}"

Document Content:
${context}

Please provide a thorough response based solely on the information in the documents above. If the documents don't contain enough information to fully answer the question, please indicate what information is available and what might be missing.`;

    const bedrockParams = {
      modelId: 'global.anthropic.claude-sonnet-4-20250514-v1:0',
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 4000,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    };
    
    const bedrockResult = await bedrock.send(new InvokeModelCommand(bedrockParams));
    const response = JSON.parse(new TextDecoder().decode(bedrockResult.body));
    
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        answer: response.content[0].text,
        sources: retrieveResult.ResultItems.map(item => ({
          title: item.DocumentTitle || 'Document',
          uri: item.DocumentURI || '',
          excerpt: item.Content?.substring(0, 200) + '...'
        }))
      })
    };
    
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
