# Technical Design Document

## Architecture Overview

The RAG implementation follows a serverless architecture using AWS services for document indexing, retrieval, and response generation. The system consists of a React frontend, Node.js backend API, Amazon Kendra for document search, and Amazon Bedrock for response generation.

## System Components

### Frontend Layer
- **Technology**: React.js (hosted locally)
- **Purpose**: Provides user interface for submitting queries and displaying responses
- **Key Features**: 
  - Query input form
  - Response display area
  - Loading states and error handling

### Backend API Layer
- **Technology**: Node.js with Express framework
- **Runtime**: AWS Lambda with Node.js runtime
- **Purpose**: Handles API requests, orchestrates Kendra queries, and Bedrock interactions
- **Endpoints**:
  - POST /api/query - Process natural language queries
  - GET /api/health - Health check endpoint

### Document Processing Layer
- **Technology**: Amazon Kendra
- **Purpose**: Document indexing, vector embedding generation, and semantic search
- **Features**:
  - Automatic document ingestion from S3 bucket
  - Built-in text extraction and preprocessing
  - Semantic search capabilities
  - Relevance scoring

### Response Generation Layer
- **Technology**: Amazon Bedrock with Claude 4 model
- **Purpose**: Generate contextual responses based on retrieved documents
- **Integration**: Receives document context from Kendra and generates human-like responses

## Data Flow Architecture

```
User Query → React Frontend → API Gateway → Lambda Function → Kendra Search → Document Retrieval → Bedrock Claude 4 → Generated Response → Frontend Display
```

### Detailed Data Flow
1. User submits natural language query through React interface
2. Frontend sends POST request to API Gateway endpoint
3. Lambda function receives request and processes query
4. Lambda queries Amazon Kendra index with user question
5. Kendra returns relevant document excerpts with confidence scores
6. Lambda sends retrieved context to Bedrock Claude 4 model
7. Bedrock generates comprehensive response based on document context
8. Response is returned through API Gateway to frontend
9. Frontend displays formatted response to user

## Infrastructure Components

### AWS CDK Stack
- **S3 Bucket**: Document storage for Kendra ingestion
- **Amazon Kendra Index**: Document search and retrieval service
- **Lambda Functions**: Backend API processing
- **API Gateway**: REST API endpoint management
- **IAM Roles**: Service permissions and access control

### Document Storage
- **Source**: ~/ea_sample_docs/rag_docs folder
- **Destination**: S3 bucket for Kendra ingestion
- **Supported Formats**: PDF, DOC, DOCX, TXT, HTML
- **Processing**: Automatic text extraction and indexing by Kendra

## Security Considerations

### Access Control
- IAM roles with least privilege access
- API Gateway with appropriate throttling
- Lambda execution roles with minimal required permissions

### Data Protection
- Documents stored in private S3 bucket
- Encrypted data transmission between services
- No persistent storage of user queries

## Performance Considerations

### Scalability
- Lambda auto-scaling for API requests
- Kendra handles concurrent search requests
- Bedrock managed service scaling

### Optimization
- Kendra relevance tuning for better search results
- Response caching for frequently asked questions
- Efficient document chunking for context windows

## Development and Deployment

### Local Development
- React development server for frontend testing
- Local Lambda simulation for API development
- AWS CLI for service interaction during development

### Deployment Strategy
- CDK deployment for infrastructure provisioning
- Automated document upload to S3 bucket
- Kendra index creation and document synchronization

## Integration Points

### Kendra Configuration
- Document metadata extraction
- Custom field mapping for enhanced search
- Relevance feedback integration

### Bedrock Integration
- Claude 4 model selection for optimal performance
- Context window management for large documents
- Response formatting and error handling

## Error Handling

### System Resilience
- Graceful degradation when services are unavailable
- Retry logic for transient failures
- User-friendly error messages for system issues

### Monitoring and Logging
- CloudWatch logs for Lambda functions
- Kendra query metrics and performance monitoring
- API Gateway request/response logging
