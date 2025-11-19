import * as cdk from 'aws-cdk-lib';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as kendra from 'aws-cdk-lib/aws-kendra';
import { Construct } from 'constructs';

export class RagImplementationStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const suffix = '111920251328';

    // S3 bucket for document storage
    const documentBucket = new s3.Bucket(this, `RagDocumentBucket${suffix}`, {
      bucketName: `rag-documents-${suffix}`,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      cors: [{
        allowedMethods: [s3.HttpMethods.GET, s3.HttpMethods.PUT, s3.HttpMethods.POST],
        allowedOrigins: ['*'],
        allowedHeaders: ['*'],
      }],
    });

    // Kendra service role
    const kendraRole = new iam.Role(this, `KendraServiceRole${suffix}`, {
      assumedBy: new iam.ServicePrincipal('kendra.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('CloudWatchLogsFullAccess'),
      ],
    });

    // Kendra data source role
    const kendraDataSourceRole = new iam.Role(this, `KendraDataSourceRole${suffix}`, {
      assumedBy: new iam.ServicePrincipal('kendra.amazonaws.com'),
      inlinePolicies: {
        S3Access: new iam.PolicyDocument({
          statements: [
            new iam.PolicyStatement({
              effect: iam.Effect.ALLOW,
              actions: [
                's3:GetObject',
                's3:ListBucket',
              ],
              resources: [
                documentBucket.bucketArn,
                `${documentBucket.bucketArn}/*`,
              ],
            }),
          ],
        }),
      },
    });

    // Kendra index
    const kendraIndex = new kendra.CfnIndex(this, `RagKendraIndex${suffix}`, {
      name: `rag-index-${suffix}`,
      edition: 'DEVELOPER_EDITION',
      roleArn: kendraRole.roleArn,
    });

    // Kendra data source
    const kendraDataSource = new kendra.CfnDataSource(this, `RagKendraDataSource${suffix}`, {
      indexId: kendraIndex.attrId,
      name: `rag-datasource-${suffix}`,
      type: 'S3',
      roleArn: kendraDataSourceRole.roleArn,
      dataSourceConfiguration: {
        s3Configuration: {
          bucketName: documentBucket.bucketName,
        },
      },
    });

    // Lambda execution role
    const lambdaRole = new iam.Role(this, `RagLambdaRole${suffix}`, {
      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('service-role/AWSLambdaBasicExecutionRole'),
      ],
      inlinePolicies: {
        KendraAccess: new iam.PolicyDocument({
          statements: [
            new iam.PolicyStatement({
              effect: iam.Effect.ALLOW,
              actions: [
                'kendra:Retrieve',
                'kendra:Query',
              ],
              resources: [kendraIndex.attrArn],
            }),
          ],
        }),
        BedrockAccess: new iam.PolicyDocument({
          statements: [
            new iam.PolicyStatement({
              effect: iam.Effect.ALLOW,
              actions: [
                'bedrock:InvokeModel',
              ],
              resources: [
                'arn:aws:bedrock:*:*:inference-profile/global.anthropic.claude-sonnet-4-20250514-v1:0',
                'arn:aws:bedrock:*::foundation-model/anthropic.claude-sonnet-4-20250514-v1:0'
              ],
            }),
          ],
        }),
      },
    });

    // Lambda function
    const ragLambda = new lambda.Function(this, `RagLambdaFunction${suffix}`, {
      functionName: `rag-api-${suffix}`,
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset('../src/lambda'),
      role: lambdaRole,
      environment: {
        KENDRA_INDEX_ID: kendraIndex.attrId,
      },
      timeout: cdk.Duration.minutes(5),
    });

    // API Gateway
    const api = new apigateway.RestApi(this, `RagApi${suffix}`, {
      restApiName: `rag-api-${suffix}`,
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    const apiResource = api.root.addResource('api');
    const queryResource = apiResource.addResource('query');
    const healthResource = apiResource.addResource('health');

    queryResource.addMethod('POST', new apigateway.LambdaIntegration(ragLambda));
    healthResource.addMethod('GET', new apigateway.LambdaIntegration(ragLambda));

    // Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL',
    });

    new cdk.CfnOutput(this, 'BucketName', {
      value: documentBucket.bucketName,
      description: 'S3 Bucket for documents',
    });

    new cdk.CfnOutput(this, 'KendraIndexId', {
      value: kendraIndex.attrId,
      description: 'Kendra Index ID',
    });
  }
}
