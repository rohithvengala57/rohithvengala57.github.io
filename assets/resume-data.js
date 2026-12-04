/* Generated from the resume .docx — do not hand-edit. */
window.RESUME = {
 "jobs": [
  {
   "co": "Capital One",
   "role": "Software Engineer - AI / Machine Learning Systems",
   "period": "Jan 2025 – Present",
   "bullets": [
    "Built a Multi-Agent Fraud Investigation Engine on AWS Bedrock using Python, boto3, LangGraph, FastAPI, Pydantic, and RAG, calling Anthropic Claude through the Bedrock Converse API with tool use; implemented a four-agent state machine (understanding -> reasoning -> validation -> explanation) automating fraud dispute investigation, with a bounded revision loop and deterministic escalation to human review after three failed revisions.",
    "Built the RAG layer on Bedrock Knowledge Bases: ingested fraud operations manuals and policy documents from Amazon S3 with semantic and hierarchical chunking, Titan Text Embeddings V2, and Amazon OpenSearch Serverless as the vector store, using the Retrieve and RetrieveAndGenerate APIs with metadata filtering, hybrid search, Cohere Rerank, and source citations.",
    "Built Bedrock Agents and Amazon Bedrock AgentCore runtimes with action groups backed by AWS Lambda and OpenAPI schemas for transaction lookups, case creation, and CRM updates, using return of control for human approval, session state, and AgentCore Memory, Identity, and Observability for production agent operations.",
    "Configured Bedrock Guardrails for PII detection and redaction, denied topics, content filters, word filters, and contextual grounding checks on every model call, layered on deterministic redaction middleware that tokenized account identifiers before any text reached Claude.",
    "Built a Bedrock model gateway in Python and JavaScript (AWS SDK for JavaScript v3) over Claude, Amazon Nova, Llama, and Mistral with cross-region inference profiles, Intelligent Prompt Routing, retries, fallbacks, and token budgeting; used provisioned throughput for steady fraud traffic, batch inference for back-office jobs, and served open-weight models on vLLM in Amazon EKS.",
    "Shipped serverless Bedrock APIs on API Gateway, AWS Lambda (Python and Node.js), and Step Functions, orchestrating multi-step prompt chains with Bedrock Flows and versioning prompts in Bedrock Prompt Management; provisioned all Bedrock resources with Terraform and AWS CDK (TypeScript).",
    "Secured Bedrock workloads with least-privilege IAM policies scoped to specific model ARNs, VPC interface endpoints (AWS PrivateLink) so model traffic never left the VPC, KMS customer-managed keys, CloudTrail auditing, and Bedrock model invocation logging to S3 and CloudWatch for compliance review.",
    "Split compliance enforcement into deterministic rule checks for hard Reg E constraints such as provisional-credit timing and dollar thresholds, plus a Bedrock Knowledge Base-backed validation agent over a fraud operations manual for policy judgment calls.",
    "Enforced tool-scoped agent permissions over a typed shared state: read-only transaction and account lookups were bound to the reasoning agent, CRM writes were gated behind human approval, and every prompt, tool call, and state transition was logged for audit replay.",
    "Built a regression evaluation harness of 2,500 labeled disputes across five fraud types, achieving 92% end-to-end verdict accuracy and a 99.4% validator catch rate; ran Bedrock model evaluation jobs (LLM-as-a-judge and RAG evaluation) on every prompt or model change as a quality gate, and fine-tuned a Claude Haiku model on Bedrock for dispute classification.",
    "Reduced p95 end-to-end multi-agent latency from 42 seconds to 14 seconds and cut Bedrock token cost 38% by prefetching transaction history, routing understanding and explanation to Claude Haiku and Amazon Nova Lite, enabling Bedrock prompt caching, and streaming partial output with ConverseStream.",
    "Designed a real-time transaction-processing pipeline on PySpark handling 10M+ records per day, cutting downstream false-positive alerts 18%, and cut a multi-source ETL pipeline from 8 hours to 4.5 hours (44%) by profiling bottlenecks and rewriting transformations across Oracle and SQL Server sources into Amazon Redshift through AWS Glue.",
    "Built a streaming fraud-signal pipeline on Apache Kafka (Confluent / Amazon MSK) and Apache Flink, capturing account and transaction changes from PostgreSQL with Debezium CDC, enforcing Avro contracts through a schema registry, and routing poison messages to Amazon SQS dead-letter queues for replay.",
    "Built a lakehouse on Databricks with Delta Lake and Apache Iceberg tables on Amazon S3, orchestrated with Apache Airflow and dbt, publishing curated fraud and dispute datasets to Snowflake, and gating every load with Great Expectations data-quality checks.",
    "Productionized machine learning models built by data science teams and owned their Docker and MLflow deployment pipelines: packaging, testing, versioning, release management, rollback, model serving, and promotion across development, staging, and production.",
    "Instrumented Bedrock and pipeline services with OpenTelemetry and Amazon CloudWatch (invocation, token, latency, and throttling metrics), plus Datadog, Splunk, and Prometheus/Grafana dashboards tracking throughput, failure rates, drift, and prediction quality; defined SLIs/SLOs with PagerDuty alerting and runbooks.",
    "Built predictive services over 500K+ customer accounts using Python, LightGBM, and pandas, and developed an NLP classification workflow with spaCy and NLTK over support logs that cut response turnaround time by 35%.",
    "Implemented hybrid retrieval combining BM25 in OpenSearch with dense Bedrock embeddings (Titan, Cohere Embed) in pgvector on Aurora PostgreSQL, plus re-ranking, chunking, and metadata filters; prototyped indexes on Pinecone, FAISS, and Qdrant, and scored faithfulness and answer relevance with DeepEval and RAGAS.",
    "Traced every Bedrock agent run, prompt version, and tool call with LangSmith and Langfuse; prototyped agent designs in LangChain (langchain-aws), Strands Agents, LlamaIndex, CrewAI, and AutoGen before standardizing on LangGraph with Bedrock.",
    "Ran model training and batch inference on Amazon SageMaker and Kubeflow Pipelines, tracking experiments in Weights & Biases, serving shared features from Feast, deploying models through KServe and Triton Inference Server, and monitoring drift and prediction quality in Arize.",
    "Developed Java Spring Boot and Python FastAPI microservices exposing REST, gRPC/Protobuf, and GraphQL endpoints, with Redis caching, Hibernate/JPA persistence, OpenAPI/Swagger contracts, and Temporal workflows for long-running dispute cases.",
    "Built the fraud-analyst review console in React, Next.js, JavaScript, TypeScript, Redux, Tailwind CSS, and Material UI, with a streaming Bedrock chat assistant (ConverseStream via a Node.js API, Server-Sent Events) showing cited Knowledge Base answers, WebSockets for live case updates, and tests in Jest, React Testing Library, Playwright, and Cypress.",
    "Provisioned AWS infrastructure with Terraform and AWS CDK; shipped services to Amazon EKS and ECS/Fargate with Helm and ArgoCD (GitOps) through GitHub Actions and Jenkins, with SonarQube, Checkmarx, Snyk, and Trivy gates and Pytest, Postman, REST Assured, WireMock, K6, and JMeter API, contract, and load tests blocking release.",
    "Secured services and internal tools with OAuth 2.0/OIDC and SAML SSO through Okta and Microsoft Entra ID, JWT service-to-service auth, least-privilege AWS IAM roles, KMS envelope encryption, and secrets in HashiCorp Vault and AWS Secrets Manager; mTLS between services via Istio.",
    "Published fraud-operations dashboards in Tableau, Power BI, and Amazon QuickSight over Snowflake and Amazon Athena, and optimized SQL queries and data-processing jobs over large financial datasets, improving reporting accuracy and reducing execution cost.",
    "Partnered with data engineers, data scientists, risk analysts, and business stakeholders in design reviews and code reviews to translate operational requirements into scalable service designs, debug production issues, and improve system accuracy, testability, efficiency, and reliability."
   ]
  },
  {
   "co": "Amazon",
   "role": "Software Development Engineer",
   "period": "Oct 2021 – Jan 2023",
   "bullets": [
    "Modeled and optimized DynamoDB tables for onboarding state tracking and transaction processing, designing partition and sort keys, secondary indexes, and access patterns to sustain high-throughput, low-latency reads and writes for distributed services under peak load.",
    "Designed distributed workflows on AWS Step Functions and Lambda, decomposing a monolithic onboarding process into independent microservices with retry handling, fault isolation, and durable state, and decoupled them with an Amazon SQS and SNS event-driven architecture that eliminated workflow dependency failures at peak.",
    "Built and maintained RESTful JSON APIs on AWS API Gateway serving as contracts between frontend applications, orchestration services, and backend systems and supporting API-based real-time inference and data-processing workflows.",
    "Implemented ML-assisted document validation and NLP-based extraction using Python, Amazon Textract, and AWS AI services to extract text and form fields, classify licensing documents, flag incomplete or mismatched submissions, and improve automated compliance processing.",
    "Created monitoring, custom metrics, and anomaly detection with Amazon CloudWatch and Python to triage product/system issues, debug and track failures, analyze impact on service operations, and reduce issue-resolution time by ~30%.",
    "Led the migration of licensing-fee processing workflows across financial systems using Java and SQL validation frameworks, guaranteeing data consistency, backward compatibility, and exact reconciliation with zero customer-facing impact.",
    "Developed a scalable seller onboarding platform for 3P Licensing Brands, delivering backend services and a seller-facing React, TypeScript, and Redux UI behind Amazon CloudFront and Route 53 for registration, licensing verification, and onboarding, with Jest, Cypress, and JMeter tests ahead of peak events.",
    "Defined infrastructure as code with AWS CDK (TypeScript) and CloudFormation, and shipped services through AWS CodePipeline, CodeBuild, CodeDeploy, and Amazon ECR to Amazon ECS on Fargate and AWS Lambda.",
    "Built Java Spring Boot services with Hibernate/JPA over Amazon Aurora PostgreSQL and RDS MySQL, adding Amazon ElastiCache (Redis) caching for hot onboarding and licensing lookups.",
    "Streamed onboarding and licensing events through Amazon Kinesis into Amazon S3, cataloged them with AWS Glue, queried them with Amazon Athena, ran batch Spark jobs on Amazon EMR, and reported funnel metrics in Amazon QuickSight.",
    "Hardened services with least-privilege AWS IAM policies, KMS encryption, AWS Secrets Manager, Amazon Cognito authentication, AWS CloudTrail auditing, and AWS X-Ray distributed tracing across Lambda and ECS services.",
    "Improved deployment reliability by integrating Selenium and TestNG regression automation plus JUnit/Mockito unit testing into AWS CodePipeline; participated in design reviews, code reviews, documentation, production support, and hiring and interview panels."
   ]
  },
  {
   "co": "Kickstartx",
   "role": "Software Developer",
   "period": "Oct 2019 – Sep 2021",
   "bullets": [
    "Architected a Learning Management System from scratch with Python, Django, and PostgreSQL, sustaining ~800 requests/second, and deployed it as containerized microservices on Docker and Kubernetes for horizontal scaling, high availability, and environment parity.",
    "Optimized database architecture and query performance through normalized schemas, targeted indexing strategies, data structures and algorithms, performance profiling, and concurrency handling under contention, improving throughput and stability under heavy load.",
    "Engineered a multi-tenant, service-oriented architecture with tenant isolation, role-based access control, OAuth2 authentication, and well-defined REST APIs for user management, course delivery, assessments, and analytics.",
    "Built end-to-end CI/CD on Jenkins and GitLab CI with a layered testing architecture (unit, integration, E2E, API automation, and contract tests using Pytest, Selenium, and Postman), and monitored production with Prometheus, Grafana, ELK Stack, and Sentry; tracked engagement with Google Analytics and Mixpanel.",
    "Built asynchronous processing for grading, notifications, and report generation with Celery and RabbitMQ, Redis caching and rate limiting, and Elasticsearch-powered course and content search.",
    "Developed the learner and instructor web apps in React and Angular with HTML, CSS, Sass, and Bootstrap, plus Node.js/Express.js services and WebSockets for real-time classroom features.",
    "Integrated e-learning standards and third-party services: LTI for tool interoperability, xAPI for learning-activity tracking, Stripe and PayPal for payments, SendGrid and Twilio for email/SMS, and Zoom and WebRTC for live sessions.",
    "Delivered course media from Amazon S3 through Amazon CloudFront with HLS video streaming, served the platform behind NGINX on Ubuntu Linux, and automated server configuration with Ansible.",
    "Led cross-functional system-design discussions, contributed technical documentation and educational guidance, and mentored a team of six engineers through code reviews, design reviews, and adoption of scalable architecture patterns."
   ]
  }
 ],
 "projects": [
  {
   "name": "RAG Document Q&A",
   "desc": "Built an information-retrieval and Retrieval-Augmented Generation service for long PDFs on Bedrock Knowledge Bases using document chunking, Titan embeddings, OpenSearch Serverless vector search, Claude on Bedrock for grounded answers with citations, and an evaluation harness measuring response faithfulness with Bedrock RAG evaluation."
  },
  {
   "name": "Compliance / Policy Extractor",
   "desc": "Built a Bedrock-based data-processing service (Claude via the Converse API tool use, Lambda, Step Functions) converting unstructured documents into validated structured outputs with schema enforcement, confidence scoring, idempotent retries, and reliability controls."
  },
  {
   "name": "Computer Vision / Deep Learning",
   "desc": "Built image-classification projects including face-mask detection; publication: “Face Mask Detection using Deep Learning.”"
  },
  {
   "name": "Blockchain / Web3",
   "desc": "Wrote and tested Solidity smart contracts on Ethereum (EVM) with Web3.js and MetaMask wallet integration, indexed on-chain events with The Graph, and built sample programs on Solana and Polkadot."
  },
  {
   "name": "Embedded / Real-Time Systems",
   "desc": "Built device and firmware projects on Embedded Linux, VxWorks, and QNX, with FPGA logic in VHDL, board bring-up and debugging over JTAG and GDB, and device communication over SPI, MQTT, and Modbus."
  },
  {
   "name": "Healthcare Interoperability",
   "desc": "Built an integration service exchanging clinical data through HL7 v2 messages and FHIR REST resources, and worked with MEDHOST and iKnowMed clinical system data."
  },
  {
   "name": "Game Engines / 3D",
   "desc": "Built interactive 3D and VR/AR prototypes in Unity, Unreal Engine, and Godot, and browser-based 3D scenes with Three.js and WebGL."
  }
 ]
};
