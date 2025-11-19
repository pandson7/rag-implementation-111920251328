# RAG Implementation Project

A complete Retrieval Augmented Generation (RAG) solution built on AWS, featuring natural language document querying with AI-powered responses.

## 🚀 Features

- **Natural Language Queries**: Ask questions in plain English about your documents
- **Comprehensive Responses**: Get detailed answers with full context from multiple sources
- **Modern Web Interface**: React TypeScript frontend with responsive design
- **Serverless Architecture**: Built on AWS Lambda, API Gateway, S3, Kendra, and Bedrock
- **Production Ready**: Proper security, error handling, and CORS configuration

## 🏗️ Architecture

### Backend Services
- **Amazon Kendra**: Document indexing and intelligent search
- **Amazon S3**: Secure document storage
- **AWS Lambda**: API processing with Node.js 22.x
- **Amazon API Gateway**: RESTful API with CORS support
- **Amazon Bedrock**: Claude 4 Sonnet for response generation

### Frontend Application
- **React + TypeScript**: Modern web application
- **Real-time Processing**: Direct API integration
- **Responsive Design**: Works on desktop and mobile

## 📋 Prerequisites

- AWS CLI configured with appropriate permissions
- Node.js 18+ and npm
- AWS CDK CLI installed
- Access to Amazon Bedrock Claude 4 Sonnet model

## 🛠️ Installation & Deployment

### 1. Deploy Infrastructure

```bash
cd cdk-app
npm install
cdk bootstrap  # If first time using CDK in this region
cdk deploy
```

### 2. Upload Documents

Upload your documents to the created S3 bucket. The system will automatically index them.

### 3. Start Frontend

```bash
cd src/frontend
npm install
npm start
```

The application will be available at `http://localhost:3000`

## 📊 Project Structure

```
rag-implementation-111920251328/
├── README.md                    # This file
├── PROJECT_SUMMARY.md          # Detailed project summary
├── cdk-app/                    # AWS CDK infrastructure
│   ├── app.ts                  # CDK app entry point
│   ├── rag-stack.ts           # Main infrastructure stack
│   └── package.json           # CDK dependencies
├── src/
│   ├── frontend/              # React TypeScript application
│   │   ├── src/
│   │   │   ├── App.tsx        # Main application component
│   │   │   └── index.tsx      # Application entry point
│   │   └── package.json       # Frontend dependencies
│   ├── backend/               # Backend utilities
│   └── lambda/                # Lambda function code
│       ├── index.js           # Main Lambda handler
│       └── package.json       # Lambda dependencies
├── specs/                     # Project specifications
│   ├── requirements.md        # Functional requirements
│   ├── design.md             # Technical design
│   └── tasks.md              # Implementation tasks
├── tests/                     # Validation tests
│   ├── test-queries.js       # API test queries
│   ├── final-validation.js   # Comprehensive validation
│   └── browser-test.html     # Frontend integration test
├── generated-diagrams/        # Architecture diagrams
│   ├── rag_architecture.png  # System architecture
│   ├── rag_infrastructure.png # AWS infrastructure
│   ├── rag_data_flow.png     # Data flow diagram
│   └── rag_security.png      # Security architecture
└── pricing/                   # Cost analysis
    └── rag_cost_analysis.md   # Detailed pricing breakdown
```

## 🔧 Configuration

### Environment Variables

The Lambda function uses these environment variables (automatically set by CDK):
- `KENDRA_INDEX_ID`: Amazon Kendra index identifier
- `BEDROCK_MODEL_ID`: Amazon Bedrock model identifier

### API Endpoints

- `GET /api/health` - Health check
- `POST /api/query` - Process natural language queries

## 📝 Usage Examples

### Sample Queries

1. **Architecture Questions**: "What are the key principles of SaaS architecture?"
2. **Technical Details**: "How does multi-tenancy work in SaaS applications?"
3. **Business Context**: "What are the business objectives of adopting SaaS?"

### API Usage

```javascript
// Query the RAG system
const response = await fetch('https://your-api-gateway-url/api/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    query: 'What are the key principles of SaaS architecture?'
  })
});

const result = await response.json();
console.log(result.answer);
```

## 🧪 Testing

### Run Validation Tests

```bash
# Test API endpoints
node tests/test-queries.js

# Run comprehensive validation
node tests/final-validation.js

# Open browser test
open tests/browser-test.html
```

### Test Results
- ✅ All API endpoints responding correctly
- ✅ Document retrieval working with comprehensive context
- ✅ AI response generation producing detailed answers
- ✅ Frontend-backend integration successful
- ✅ CORS configuration properly set

## 💰 Cost Analysis

Estimated monthly costs for moderate usage:
- **Amazon Kendra Developer Edition**: ~$810/month
- **Amazon Bedrock Claude 4**: ~$15-30/month
- **AWS Lambda**: ~$1-5/month
- **Amazon S3**: ~$1-3/month
- **API Gateway**: ~$1-5/month

See `pricing/rag_cost_analysis.md` for detailed breakdown.

## 🔒 Security

- **IAM Least Privilege**: All services have minimal required permissions
- **Private S3 Bucket**: Documents stored securely
- **API Gateway Throttling**: Rate limiting enabled
- **CORS Configuration**: Properly configured for web access

## 🚀 Performance

- **Query Response Time**: 10-20 seconds average
- **Document Indexing**: Automatic with S3 integration
- **Scalability**: Serverless architecture scales automatically
- **Availability**: 99.9% uptime with AWS managed services

## 🛠️ Troubleshooting

### Common Issues

1. **Kendra Index Not Ready**: Wait 10-15 minutes after deployment for indexing to complete
2. **CORS Errors**: Ensure API Gateway CORS is properly configured
3. **Bedrock Access**: Verify model access is enabled in your AWS region
4. **Lambda Timeouts**: Check CloudWatch logs for detailed error information

### Monitoring

- **CloudWatch Logs**: Lambda function logs available in CloudWatch
- **API Gateway Metrics**: Request/response metrics in CloudWatch
- **Kendra Metrics**: Search and indexing metrics available

## 📚 Documentation

- `specs/requirements.md` - Functional requirements
- `specs/design.md` - Technical design decisions
- `specs/tasks.md` - Implementation task breakdown
- `PROJECT_SUMMARY.md` - Comprehensive project summary

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For questions or issues:
1. Check the troubleshooting section above
2. Review CloudWatch logs for detailed error information
3. Consult AWS documentation for service-specific issues

---

**Status**: ✅ Production Ready | **Last Updated**: November 19, 2025
