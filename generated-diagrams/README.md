# RAG Implementation - AWS Architecture Diagrams

This directory contains AWS architecture diagrams for the RAG (Retrieval-Augmented Generation) implementation project.

## Generated Diagrams

### 1. RAG Architecture Overview (`rag_architecture.png`)
- **Purpose**: High-level system architecture showing main components and data flow
- **Components**: User interface, API Gateway, Lambda functions, Kendra search, Bedrock AI, S3 storage
- **Flow**: User query → React frontend → API Gateway → Lambda → Kendra search → Bedrock AI → Response

### 2. Data Flow Process (`rag_data_flow.png`)
- **Purpose**: Detailed step-by-step data processing workflow
- **Stages**: 
  1. Document ingestion from local to S3
  2. Kendra indexing and vector embeddings
  3. User query processing
  4. Semantic search and retrieval
  5. AI response generation
  6. Response delivery to user

### 3. Infrastructure Components (`rag_infrastructure.png`)
- **Purpose**: AWS infrastructure provisioning and service relationships
- **Components**: CDK deployment, S3 storage, Kendra service, Bedrock AI, Lambda compute, API Gateway, IAM roles, CloudWatch monitoring
- **Focus**: Infrastructure as Code deployment and service interconnections

### 4. Security Architecture (`rag_security.png`)
- **Purpose**: Security controls, IAM permissions, and data protection
- **Components**: API Gateway security, Lambda execution roles, service-specific IAM policies, KMS encryption, TLS/SSL protection
- **Focus**: Least privilege access, data encryption, secure API endpoints

## Technical Implementation Details

Based on the design document analysis:

- **Frontend**: React.js application (local development)
- **Backend**: Node.js Lambda functions with Express framework
- **Search**: Amazon Kendra for document indexing and semantic search
- **AI**: Amazon Bedrock with Claude 4 model for response generation
- **Storage**: S3 bucket for document repository
- **API**: API Gateway for REST endpoint management
- **Security**: IAM roles with least privilege access
- **Monitoring**: CloudWatch for logs and metrics

## Document Processing Flow

1. Documents from `~/ea_sample_docs/rag_docs` are uploaded to S3
2. Kendra automatically indexes documents and creates vector embeddings
3. User queries are processed through the React frontend
4. Lambda functions orchestrate Kendra searches and Bedrock AI interactions
5. Contextual responses are generated and returned to users

## Security Considerations

- Private S3 bucket with encrypted storage
- IAM roles with minimal required permissions
- API Gateway throttling and CORS configuration
- TLS/SSL encryption for data in transit
- No persistent storage of user queries

## Deployment Strategy

- AWS CDK for infrastructure provisioning
- Automated document upload and Kendra synchronization
- Serverless architecture for auto-scaling
- CloudWatch monitoring and logging

Generated on: November 19, 2025
Project: RAG Implementation (rag-implementation-111920251328)
