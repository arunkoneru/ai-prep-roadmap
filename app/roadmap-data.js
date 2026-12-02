/*
 * Roadmap content. Hours are estimates of focused study/build time.
 * Roles: "AIE" = AI Engineer, "FDE" = Forward Deployed Engineer.
 * Resource cost: every resource is free. Paid exams and memberships are skipped on purpose.
 * IDs are stable keys for saved progress. Do not rename an id once you have progress on it.
 */
window.ROADMAP = {
  version: 1,
  title: "AI Engineer + FDE Roadmap",
  habits: [
    "Write a weekly learning note (what you built, what broke, what you learned) and push it to GitHub.",
    "Read one practitioner post a week: Latent Space, The Batch, Simon Willison's blog, Eugene Yan, Hamel Husain.",
    "Build in public: share each phase project on LinkedIn with a short demo video.",
    "Use an AI coding assistant every day you code, and notice where it helps and where it fails.",
    "Every Sunday, log your hours here and check the projected finish date."
  ],
  phases: [
    {
      id: "p0",
      title: "Orientation & setup",
      summary: "Get a modern developer setup and accounts in place so every later phase is about learning, not yak-shaving.",
      leverage: "You already know how to plan large programs of work. Treat this roadmap like a delivery plan with milestones.",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p0t1", title: "Developer machine: VS Code, Git, Python via uv, Docker Desktop", hours: 3, roles: ["AIE", "FDE"] },
        { id: "p0t2", title: "GitHub fluency: branches, pull requests, Actions basics; create a public portfolio repo", hours: 2, roles: ["AIE", "FDE"] },
        { id: "p0t3", title: "Accounts with spend limits: Azure (budget alert), Anthropic and OpenAI API keys, Hugging Face", hours: 1, roles: ["AIE", "FDE"] },
        { id: "p0t4", title: "Baseline: rate your skills in this app, write your 'why', list 15 target companies", hours: 2, roles: ["AIE", "FDE"] }
      ],
      resources: [
        { id: "p0v1", title: "freeCodeCamp: Git and GitHub for Beginners (crash course)", url: "https://www.youtube.com/watch?v=RGOj5yH7evk", type: "Video", format: "video", cost: "Free", priority: "core", start: true, note: "About 1 hour." },
        { id: "p0r1", title: "uv: Python package and project manager", url: "https://docs.astral.sh/uv/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p0r2", title: "GitHub Skills (interactive Git/GitHub/Actions courses)", url: "https://skills.github.com/", type: "Course", cost: "Free", priority: "core" },
        { id: "p0r3", title: "Azure free account", url: "https://azure.microsoft.com/en-us/free/", type: "Setup", cost: "Free", priority: "core" }
      ],
      project: null
    },
    {
      id: "p1",
      title: "Python & backend engineering",
      summary: "Close the biggest gap first: production-quality Python, APIs, tests and containers. Every AI Engineer and FDE job assumes this.",
      leverage: "Your SQL, data modelling and data quality instincts carry over directly. The new part is writing services, not pipelines.",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p1t1", title: "Modern Python: type hints, dataclasses, generators, context managers, error handling", hours: 8, roles: ["AIE", "FDE"] },
        { id: "p1t2", title: "Project structure, packaging, virtual environments (uv), linting and formatting (ruff)", hours: 3, roles: ["AIE", "FDE"] },
        { id: "p1t3", title: "Testing with pytest: fixtures, mocking, coverage", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p1t4", title: "Async Python with asyncio and httpx (LLM apps are I/O bound)", hours: 4, roles: ["AIE"] },
        { id: "p1t5", title: "REST APIs with FastAPI and Pydantic: routing, validation, auth basics, OpenAPI", hours: 8, roles: ["AIE", "FDE"] },
        { id: "p1t6", title: "Databases from application code: SQLAlchemy/psycopg, migrations, Postgres", hours: 3, roles: ["AIE", "FDE"] },
        { id: "p1t7", title: "Docker: images, multi-stage builds, docker compose", hours: 5, roles: ["AIE", "FDE"] }
      ],
      resources: [
        { id: "p1v1", title: "freeCodeCamp: Python API Development, comprehensive FastAPI course", url: "https://www.youtube.com/watch?v=0sOvCWFmrtA", type: "Video course", format: "video", cost: "Free", priority: "core", note: "19 hours, follow along. Builds a real API with FastAPI, Postgres, SQLAlchemy, Alembic, pytest, Docker and CI/CD, which covers most of this phase." },
        { id: "p1v2", title: "TechWorld with Nana: Docker Tutorial for Beginners", url: "https://www.youtube.com/watch?v=3c-iBn73dDE", type: "Video course", format: "video", cost: "Free", priority: "core", note: "About 3 hours." },
        { id: "p1r0", title: "Harvard CS50P: Introduction to Programming with Python", url: "https://cs50.harvard.edu/python/", type: "Video course", format: "video", cost: "Free", priority: "core", start: true, note: "Clear lectures plus problem sets. With your CS degree, watch at 1.5x and focus on the problem sets." },
        { id: "p1r1", title: "FastAPI official tutorial", url: "https://fastapi.tiangolo.com/tutorial/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p1r2", title: "Pydantic documentation", url: "https://docs.pydantic.dev/latest/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p1r3", title: "pytest: Get started", url: "https://docs.pytest.org/en/stable/getting-started.html", type: "Docs", cost: "Free", priority: "core" },
        { id: "p1r4", title: "Docker: Get started", url: "https://docs.docker.com/get-started/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p1r5", title: "Real Python tutorials (async, typing, testing)", url: "https://realpython.com/", type: "Articles", cost: "Free", priority: "core", note: "Most tutorials are free. You don't need the membership." },
        { id: "p1r6f", title: "Beyond the Basic Stuff with Python (Al Sweigart, free online edition)", url: "https://inventwithpython.com/beyond/", type: "Book", cost: "Free", priority: "optional" },
        { id: "p1r7f", title: "Real Python: Effective Python Testing With pytest", url: "https://realpython.com/pytest-python-testing/", type: "Article", cost: "Free", priority: "optional" }
      ],
      project: {
        id: "p1p",
        title: "Data Quality API",
        hours: 8,
        description: "A FastAPI service that accepts a CSV or a table name, profiles it, proposes data quality rules and returns results. Backed by Postgres in docker compose. Your ETL experience makes this a realistic, interview-worthy service.",
        deliverables: [
          { id: "p1p1", text: "Endpoints with Pydantic request/response models and OpenAPI docs" },
          { id: "p1p2", text: "pytest suite with at least 80% coverage" },
          { id: "p1p3", text: "`docker compose up` starts the API and Postgres" },
          { id: "p1p4", text: "README with an architecture diagram and design decisions" }
        ]
      }
    },
    {
      id: "p2",
      title: "Cloud & DevOps on Azure",
      summary: "Learn to ship: identity, containers, CI/CD, infrastructure as code and monitoring. FDEs deploy into customer clouds, so this is non-negotiable.",
      leverage: "You have designed data platforms on infrastructure others ran. Now you run it yourself. Concepts transfer to AWS and GCP, which many FDE customers use.",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p2t1", title: "Cloud fundamentals: compute, storage, networking, regions, pricing (AZ-900 level)", hours: 8, roles: ["AIE", "FDE"] },
        { id: "p2t2", title: "Identity and secrets: Entra ID, RBAC, managed identity, Key Vault", hours: 4, roles: ["AIE", "FDE"] },
        { id: "p2t3", title: "Containers on Azure: Container Registry and Container Apps (scale to zero)", hours: 6, roles: ["AIE", "FDE"] },
        { id: "p2t4", title: "CI/CD with GitHub Actions: test, build, deploy, environments, OIDC login to Azure", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p2t5", title: "Infrastructure as code with Bicep (or Terraform)", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p2t6", title: "Observability: Application Insights, Azure Monitor, structured logging", hours: 3, roles: ["AIE", "FDE"] },
        { id: "p2t7", title: "Cost control: budgets, free tiers, scale to zero", hours: 1, roles: ["AIE", "FDE"] }
      ],
      resources: [
        { id: "p2v1", title: "freeCodeCamp: Azure Fundamentals (AZ-900) full course", url: "https://www.freecodecamp.org/news/azure-fundamentals-certification-az-900-exam-course", type: "Video course", format: "video", cost: "Free", priority: "core", start: true, note: "Andrew Brown's full video course. The video is embedded on this page." },
        { id: "p2v2", title: "TechWorld with Nana: GitHub Actions tutorial (CI/CD with Docker)", url: "https://www.youtube.com/watch?v=R8_veQiYBjI", type: "Video", format: "video", cost: "Free", priority: "core", note: "About 30 minutes." },
        { id: "p2r1", title: "Microsoft Learn: Azure Fundamentals (AZ-900) learning path", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/", type: "Course", cost: "Free", priority: "core", note: "The learning path is free. Skip the paid exam." },
        { id: "p2r2", title: "Azure Container Apps documentation", url: "https://learn.microsoft.com/en-us/azure/container-apps/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p2r3", title: "GitHub Actions documentation", url: "https://docs.github.com/en/actions", type: "Docs", cost: "Free", priority: "core" },
        { id: "p2r4", title: "Bicep documentation and Learn modules", url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p2r5", title: "Azure Developer Associate (AZ-204) learning path, selected modules", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/", type: "Course", cost: "Free", priority: "optional", note: "Learning path only; skip the paid exam." },
        { id: "p2r6", title: "HashiCorp Terraform tutorials", url: "https://developer.hashicorp.com/terraform/tutorials", type: "Course", cost: "Free", priority: "optional" }
      ],
      project: {
        id: "p2p",
        title: "Ship the Data Quality API to Azure",
        hours: 8,
        description: "Deploy your Phase 1 API to Azure Container Apps with a GitHub Actions pipeline, Bicep templates, Key Vault secrets and App Insights logs. Tear down and redeploy from scratch to prove it is reproducible.",
        deliverables: [
          { id: "p2p1", text: "Bicep templates create every resource" },
          { id: "p2p2", text: "Pipeline runs tests, builds the image and deploys on push to main" },
          { id: "p2p3", text: "Secrets in Key Vault via managed identity (no secrets in code)" },
          { id: "p2p4", text: "Dashboard or query in App Insights showing requests and errors" }
        ]
      }
    },
    {
      id: "p3",
      title: "LLM foundations & first AI app",
      summary: "Understand how LLMs work well enough to reason about their behaviour, then build with APIs: prompting, structured outputs and tool calling.",
      leverage: "Text-to-SQL and data assistants are where your 20 years of schemas and business logic make you better than most AI engineers.",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p3t1", title: "Just-enough ML: supervised learning, train/test splits, overfitting, precision/recall", hours: 5, roles: ["AIE"] },
        { id: "p3t2", title: "Neural nets and transformers intuition: attention, tokens, context windows, sampling", hours: 7, roles: ["AIE", "FDE"] },
        { id: "p3t3", title: "Embeddings and semantic similarity", hours: 3, roles: ["AIE", "FDE"] },
        { id: "p3t4", title: "LLM APIs: messages, system prompts, streaming, token costs, rate limits (Claude, OpenAI, Azure AI Foundry)", hours: 6, roles: ["AIE", "FDE"] },
        { id: "p3t5", title: "Prompt engineering: clear instructions, examples, structure, reasoning, prompts as versioned code", hours: 6, roles: ["AIE", "FDE"] },
        { id: "p3t6", title: "Structured outputs and tool calling with Pydantic", hours: 4, roles: ["AIE", "FDE"] },
        { id: "p3t7", title: "Model landscape: frontier vs open-weight, choosing on quality, cost and latency; local models with Ollama", hours: 3, roles: ["AIE", "FDE"] }
      ],
      resources: [
        { id: "p3v1", title: "Andrej Karpathy: Intro to Large Language Models", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", type: "Video", format: "video", cost: "Free", priority: "core", start: true, note: "1 hour. The best single overview of how LLMs work." },
        { id: "p3v2", title: "Andrej Karpathy: Deep Dive into LLMs like ChatGPT", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI", type: "Video", format: "video", cost: "Free", priority: "core", note: "3.5 hours. Watch over a few evenings." },
        { id: "p3v3", title: "DeepLearning.AI: ChatGPT Prompt Engineering for Developers", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/", type: "Video course", format: "video", cost: "Free", priority: "core", note: "1.5 hours with notebooks. The lessons apply to any model." },
        { id: "p3r1f", title: "Chip Huyen's blog (LLM apps in production, agents, GenAI platforms)", url: "https://huyenchip.com/blog/", type: "Articles", cost: "Free", priority: "core", note: "Free essays by the author of the AI Engineering book. They cover the same ground as Phases 3 to 6." },
        { id: "p3r2", title: "3Blue1Brown: Neural networks series (incl. transformers and attention)", url: "https://www.3blue1brown.com/topics/neural-networks", type: "Video", format: "video", cost: "Free", priority: "core" },
        { id: "p3r3", title: "Anthropic prompt engineering interactive tutorial", url: "https://github.com/anthropics/prompt-eng-interactive-tutorial", type: "Course", cost: "Free", priority: "core" },
        { id: "p3r4", title: "Anthropic Academy: Building with the Claude API", url: "https://anthropic.skilljar.com/claude-with-the-anthropic-api", type: "Video course", format: "video", cost: "Free", priority: "core" },
        { id: "p3r5", title: "Claude developer documentation", url: "https://docs.claude.com/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p3r6", title: "OpenAI API documentation", url: "https://platform.openai.com/docs", type: "Docs", cost: "Free", priority: "core" },
        { id: "p3r7", title: "Azure AI Foundry documentation", url: "https://learn.microsoft.com/en-us/azure/ai-foundry/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p3r8", title: "DeepLearning.AI short courses (pick prompting and function calling ones)", url: "https://www.deeplearning.ai/short-courses/", type: "Video course", format: "video", cost: "Free", priority: "optional" },
        { id: "p3r9", title: "Hugging Face LLM Course", url: "https://huggingface.co/learn/llm-course", type: "Course", cost: "Free", priority: "optional" },
        { id: "p3r10", title: "Andrej Karpathy: Neural Networks Zero to Hero", url: "https://karpathy.ai/zero-to-hero.html", type: "Video", format: "video", cost: "Free", priority: "optional", note: "Deep dive. Do it if you enjoy the math; not required for these roles." },
        { id: "p3r11", title: "Microsoft: Generative AI for Beginners", url: "https://github.com/microsoft/generative-ai-for-beginners", type: "Course", cost: "Free", priority: "core" },
        { id: "p3r12", title: "Instructor: structured outputs for LLMs", url: "https://python.useinstructor.com/", type: "Docs", cost: "Free", priority: "optional" }
      ],
      project: {
        id: "p3p",
        title: "Text-to-SQL Copilot",
        hours: 10,
        description: "A schema-aware assistant that turns business questions into SQL for a sample warehouse, validates the SQL before running it read-only, and explains the results. FastAPI backend with a simple UI, deployed to Container Apps.",
        deliverables: [
          { id: "p3p1", text: "Schema context builder (tables, columns, descriptions, sample values)" },
          { id: "p3p2", text: "Structured output plus SQL validation (e.g. sqlglot) and read-only execution" },
          { id: "p3p3", text: "30-question test set with measured accuracy, compared across two models" },
          { id: "p3p4", text: "Deployed with a short demo video" }
        ]
      }
    },
    {
      id: "p4",
      title: "RAG & data engineering for LLMs",
      summary: "Retrieval-augmented generation is the most common enterprise AI pattern. Most RAG problems are data problems: parsing, chunking, metadata, freshness and access control.",
      leverage: "This is your strongest phase. Ingestion pipelines, incremental loads, metadata design and lineage are exactly what production RAG needs.",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p4t1", title: "RAG end to end: ingest, chunk, embed, index, retrieve, generate, cite", hours: 4, roles: ["AIE", "FDE"] },
        { id: "p4t2", title: "Document parsing and chunking strategies (PDF, HTML, tables); metadata design", hours: 6, roles: ["AIE", "FDE"] },
        { id: "p4t3", title: "Vector stores: pgvector and Azure AI Search; HNSW, filters, index tuning", hours: 6, roles: ["AIE", "FDE"] },
        { id: "p4t4", title: "Hybrid search (BM25 + vectors), reranking, query rewriting, contextual retrieval", hours: 7, roles: ["AIE"] },
        { id: "p4t5", title: "Retrieval evaluation: recall@k, MRR, groundedness, faithfulness", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p4t6", title: "Production ingestion: incremental updates, dedup, freshness, ACL-aware retrieval", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p4t7", title: "Beyond basic RAG: GraphRAG, combining SQL and documents, long context vs RAG trade-offs", hours: 3, roles: ["AIE"] }
      ],
      resources: [
        { id: "p4v1", title: "freeCodeCamp: Learn RAG From Scratch (LangChain engineer)", url: "https://www.youtube.com/watch?v=sVcwVQRHIc8", type: "Video course", format: "video", cost: "Free", priority: "core", start: true, note: "About 2.5 hours, from basic RAG to query rewriting, routing and advanced indexing." },
        { id: "p4r1", title: "Anthropic: Introducing Contextual Retrieval", url: "https://www.anthropic.com/news/contextual-retrieval", type: "Article", cost: "Free", priority: "core" },
        { id: "p4r9", title: "Microsoft Architecture Center: Designing and developing a RAG solution", url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-solution-design-and-evaluation-guide", type: "Guide", cost: "Free", priority: "core", note: "Step-by-step guide written for architects: preparation, chunking, enrichment, retrieval and evaluation." },
        { id: "p4r2", title: "Azure AI Search documentation (vector and hybrid search)", url: "https://learn.microsoft.com/en-us/azure/search/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p4r3", title: "pgvector", url: "https://github.com/pgvector/pgvector", type: "Docs", cost: "Free", priority: "core" },
        { id: "p4r4", title: "Ragas: RAG evaluation framework", url: "https://docs.ragas.io/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p4r5f", title: "Azure AI Search: Retrieval-augmented generation overview", url: "https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview", type: "Docs", cost: "Free", priority: "core" },
        { id: "p4r6", title: "Pinecone Learning Center (vector search concepts)", url: "https://www.pinecone.io/learn/", type: "Articles", cost: "Free", priority: "optional" },
        { id: "p4r7", title: "LlamaIndex documentation", url: "https://docs.llamaindex.ai/", type: "Docs", cost: "Free", priority: "optional" },
        { id: "p4r8", title: "DeepLearning.AI short courses on RAG (advanced retrieval, evaluation)", url: "https://www.deeplearning.ai/short-courses/", type: "Video course", format: "video", cost: "Free", priority: "core" }
      ],
      project: {
        id: "p4p",
        title: "Enterprise Knowledge Assistant",
        hours: 12,
        description: "RAG over a realistic corpus (public company 10-K filings or a large docs site) with hybrid search, citations, document-level access control and an incremental ingestion pipeline. Ship a retrieval evaluation report.",
        deliverables: [
          { id: "p4p1", text: "Incremental ingestion pipeline (only changed documents re-embedded)" },
          { id: "p4p2", text: "Hybrid search with reranking and cited answers" },
          { id: "p4p3", text: "ACL filter: two test users see different answers" },
          { id: "p4p4", text: "Retrieval eval report comparing at least three chunking/retrieval setups" }
        ]
      }
    },
    {
      id: "p5",
      title: "Agents, tool use & MCP",
      summary: "Build systems where the model plans and calls tools. Learn when an agent is the right answer and when a simple workflow is better.",
      leverage: "Orchestration, retries, idempotency and dependency graphs are ETL ideas. Agent workflows are orchestration with a non-deterministic step.",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p5t1", title: "Workflows vs agents: prompt chaining, routing, parallelisation, orchestrator-workers", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p5t2", title: "Tool design: schemas, descriptions, error handling, idempotency", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p5t3", title: "Model Context Protocol: build MCP servers and connect clients", hours: 6, roles: ["AIE", "FDE"] },
        { id: "p5t4", title: "Frameworks: go deep on one (LangGraph or an agents SDK), survey Microsoft Agent Framework / Semantic Kernel", hours: 8, roles: ["AIE"] },
        { id: "p5t5", title: "State, memory, human-in-the-loop approvals, long-running tasks", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p5t6", title: "Agent safety: prompt injection, tool permissions, sandboxing", hours: 4, roles: ["AIE", "FDE"] },
        { id: "p5t7", title: "Coding agents as daily tools (Claude Code, GitHub Copilot) and how to use them well", hours: 3, roles: ["AIE", "FDE"] }
      ],
      resources: [
        { id: "p5v1", title: "DeepLearning.AI: AI Agents in LangGraph", url: "https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/", type: "Video course", format: "video", cost: "Free", priority: "core", note: "About 1.5 hours with notebooks." },
        { id: "p5v2", title: "DeepLearning.AI: MCP, Build Rich-Context AI Apps with Anthropic", url: "https://www.deeplearning.ai/short-courses/mcp-build-rich-context-ai-apps-with-anthropic/", type: "Video course", format: "video", cost: "Free", priority: "core", note: "About 1.5 hours. Build MCP servers and clients." },
        { id: "p5r1", title: "Anthropic: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents", type: "Article", cost: "Free", priority: "core" },
        { id: "p5r2", title: "Hugging Face Agents Course", url: "https://huggingface.co/learn/agents-course", type: "Course", cost: "Free", priority: "core" },
        { id: "p5r3", title: "Model Context Protocol documentation", url: "https://modelcontextprotocol.io/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p5r4", title: "Hugging Face MCP Course", url: "https://huggingface.co/learn/mcp-course", type: "Course", cost: "Free", priority: "core" },
        { id: "p5r5", title: "LangChain Academy: Introduction to LangGraph", url: "https://academy.langchain.com/courses/intro-to-langgraph", type: "Video course", format: "video", cost: "Free", priority: "core", start: true },
        { id: "p5r6", title: "Microsoft: AI Agents for Beginners", url: "https://github.com/microsoft/ai-agents-for-beginners", type: "Course", cost: "Free", priority: "optional" },
        { id: "p5r7", title: "OpenAI Agents SDK (Python)", url: "https://openai.github.io/openai-agents-python/", type: "Docs", cost: "Free", priority: "optional" },
        { id: "p5r8", title: "Anthropic Academy: MCP and Claude Code courses", url: "https://anthropic.skilljar.com/", type: "Course", cost: "Free", priority: "optional" }
      ],
      project: {
        id: "p5p",
        title: "Pipeline Ops Agent",
        hours: 12,
        description: "An agent that investigates failed data pipeline runs. An MCP server exposes run logs, lineage and warehouse metadata; the agent finds the root cause, proposes a fix and asks for human approval before rerunning.",
        deliverables: [
          { id: "p5p1", text: "MCP server with 4+ well-described tools (logs, lineage, schema diff, rerun)" },
          { id: "p5p2", text: "Agent loop with human approval before any write action" },
          { id: "p5p3", text: "10 seeded failure scenarios with a pass rate you can report" },
          { id: "p5p4", text: "Write-up: where the agent fails and what you would change" }
        ]
      }
    },
    {
      id: "p6",
      title: "Evals, LLMOps & production",
      summary: "What separates demos from products: evaluation, observability, cost, latency, security and knowing when to fine-tune.",
      leverage: "Evals are data quality for model outputs. Your testing and governance background is a real differentiator here.",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p6t1", title: "Eval-driven development: error analysis, golden datasets, assertions, LLM-as-judge calibration", hours: 8, roles: ["AIE", "FDE"] },
        { id: "p6t2", title: "Tracing and observability: OpenTelemetry, Langfuse or Phoenix, cost and token dashboards", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p6t3", title: "Performance and cost: prompt caching, batching, model routing, latency budgets", hours: 4, roles: ["AIE"] },
        { id: "p6t4", title: "Guardrails and security: OWASP Top 10 for LLMs, PII redaction, jailbreaks", hours: 5, roles: ["AIE", "FDE"] },
        { id: "p6t5", title: "Fine-tuning and when not to: LoRA/QLoRA, distillation, hosted fine-tuning", hours: 5, roles: ["AIE"] },
        { id: "p6t6", title: "Responsible AI and governance: privacy, model risk, audit logging", hours: 2, roles: ["AIE", "FDE"] }
      ],
      resources: [
        { id: "p6v1", title: "DeepLearning.AI: Automated Testing for LLMOps", url: "https://www.deeplearning.ai/short-courses/automated-testing-llmops/", type: "Video course", format: "video", cost: "Free", priority: "core", note: "About 1 hour. Evals in CI." },
        { id: "p6r11", title: "Weights & Biases course: LLM Apps: Evaluation", url: "https://wandb.ai/site/courses/evals/", type: "Video course", format: "video", cost: "Free", priority: "core", start: true, note: "Structured video course with notebooks on building evaluators and LLM judges." },
        { id: "p6r12", title: "DeepLearning.AI: Evaluating AI Agents", url: "https://www.deeplearning.ai/short-courses/evaluating-ai-agents/", type: "Course", format: "video", cost: "Free", priority: "core" },
        { id: "p6r1", title: "Hamel Husain: Your AI Product Needs Evals", url: "https://hamel.dev/blog/posts/evals/", type: "Article", cost: "Free", priority: "core" },
        { id: "p6r2", title: "Eugene Yan: Patterns for Building LLM-based Systems & Products", url: "https://eugeneyan.com/writing/llm-patterns/", type: "Article", cost: "Free", priority: "core" },
        { id: "p6r3", title: "OWASP Top 10 for LLM Applications", url: "https://genai.owasp.org/resource/owasp-top-10-for-llm-applications-2025/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p6r4", title: "Langfuse documentation (tracing, evals)", url: "https://langfuse.com/docs", type: "Docs", cost: "Free", priority: "core" },
        { id: "p6r5f", title: "What We Learned from a Year of Building with LLMs (O'Reilly Radar, parts I to III)", url: "https://www.oreilly.com/radar/what-we-learned-from-a-year-of-building-with-llms-part-i/", type: "Article", cost: "Free", priority: "core" },
        { id: "p6r6f", title: "Hamel Husain: Creating an LLM-as-a-Judge That Drives Business Results", url: "https://hamel.dev/blog/posts/llm-judge/", type: "Article", cost: "Free", priority: "core" },
        { id: "p6r7", title: "Arize Phoenix (open-source tracing and evals)", url: "https://phoenix.arize.com/", type: "Docs", cost: "Free", priority: "optional" },
        { id: "p6r8", title: "Full Stack Deep Learning: LLM Bootcamp", url: "https://fullstackdeeplearning.com/llm-bootcamp/", type: "Video", format: "video", cost: "Free", priority: "optional" },
        { id: "p6r9", title: "Made With ML (MLOps)", url: "https://madewithml.com/", type: "Course", cost: "Free", priority: "optional" },
        { id: "p6r10", title: "Azure AI Engineer Associate (AI-102) learning path", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/", type: "Course", cost: "Free", priority: "optional", note: "Learning path only; skip the paid exam." }
      ],
      project: {
        id: "p6p",
        title: "Productionise the Knowledge Assistant",
        hours: 11,
        description: "Turn your Phase 4 app into something you would hand a customer: an eval suite in CI that blocks regressions, tracing, a cost dashboard, guardrails and a load test.",
        deliverables: [
          { id: "p6p1", text: "Eval suite (100+ cases) runs in CI and fails the build on regression" },
          { id: "p6p2", text: "Traces for every request with cost and latency" },
          { id: "p6p3", text: "Prompt-injection and PII tests pass" },
          { id: "p6p4", text: "Load test results and a one-page cost model" }
        ]
      }
    },
    {
      id: "p7",
      title: "Forward Deployed Engineering skills",
      summary: "FDEs embed with customers to turn vague problems into shipped systems. This phase builds discovery, design writing, demos and stakeholder skills.",
      leverage: "As an architect you have already run requirements workshops, written designs and dealt with legacy systems. Reframe those stories for AI work.",
      roles: ["FDE"],
      topics: [
        { id: "p7t1", title: "What FDEs actually do: embedding with customers, prototype to production, feedback to product", hours: 2, roles: ["FDE"] },
        { id: "p7t2", title: "Discovery and problem framing: stakeholder interviews, finding the real problem, success metrics", hours: 5, roles: ["FDE"] },
        { id: "p7t3", title: "Solution design docs and technical writing for mixed audiences", hours: 5, roles: ["FDE", "AIE"] },
        { id: "p7t4", title: "Demos and storytelling: building convincing demos fast, presenting to executives", hours: 4, roles: ["FDE"] },
        { id: "p7t5", title: "Enterprise integration realities: SSO, private networking, data residency, legacy systems", hours: 4, roles: ["FDE"] },
        { id: "p7t6", title: "Managing ambiguity, scope and expectations; saying no well", hours: 3, roles: ["FDE"] }
      ],
      resources: [
        { id: "p7v1", title: "Y Combinator: How to Talk to Users (Gustaf Alströmer)", url: "https://www.youtube.com/watch?v=z1iF1c8w5Lg", type: "Video", format: "video", cost: "Free", priority: "core", start: true, note: "About 25 minutes. Customer discovery done right." },
        { id: "p7v2", title: "MIT: How to Speak (Patrick Winston)", url: "https://www.youtube.com/watch?v=Unzc731iCUY", type: "Video", format: "video", cost: "Free", priority: "core", note: "1 hour. Classic lecture on presenting and persuading." },
        { id: "p7r1f", title: "Y Combinator Startup School (watch 'How to Talk to Users')", url: "https://www.startupschool.org/", type: "Course", format: "video", cost: "Free", priority: "core", note: "Free. Teaches customer discovery questions that get honest answers." },
        { id: "p7r2", title: "Google Technical Writing courses", url: "https://developers.google.com/tech-writing", type: "Course", cost: "Free", priority: "core" },
        { id: "p7r3f", title: "Storytelling with Data blog (presenting data to executives)", url: "https://www.storytellingwithdata.com/blog", type: "Articles", cost: "Free", priority: "core" },
        { id: "p7r4", title: "Palantir blog (posts on the FDE / Delta role)", url: "https://blog.palantir.com/", type: "Article", cost: "Free", priority: "optional" },
        { id: "p7r5f", title: "Azure Well-Architected Framework (enterprise design trade-offs)", url: "https://learn.microsoft.com/en-us/azure/well-architected/", type: "Docs", cost: "Free", priority: "optional" }
      ],
      project: {
        id: "p7p",
        title: "Mock customer engagement",
        hours: 7,
        description: "Pick a fictional client (for example an insurer drowning in claims documents). Run the engagement end to end on paper and in code, reusing your earlier projects.",
        deliverables: [
          { id: "p7p1", text: "Discovery question list and a problem statement with success metrics" },
          { id: "p7p2", text: "Two-page solution design for a mixed technical/business audience" },
          { id: "p7p3", text: "One-week proof of concept built from your earlier projects" },
          { id: "p7p4", text: "Five-minute demo video and a written retro" }
        ]
      }
    },
    {
      id: "p8",
      title: "System design & interview prep",
      summary: "Convert skills into offers: coding rounds, classic and GenAI system design, FDE case interviews, behavioural stories and a portfolio.",
      leverage: "Your experience is an asset in system design and behavioural rounds. Coding rounds are where you need the most deliberate practice, so start NeetCode early (a few problems a week from Phase 3 onward).",
      roles: ["AIE", "FDE"],
      topics: [
        { id: "p8t1", title: "Coding interviews in Python: arrays, hashing, two pointers, trees, graphs (NeetCode 150 subset)", hours: 12, roles: ["AIE", "FDE"] },
        { id: "p8t2", title: "Classic system design: scaling, caching, queues, consistency, storage choices", hours: 6, roles: ["AIE", "FDE"] },
        { id: "p8t3", title: "GenAI system design: RAG chatbot, agent platform, eval pipeline, multi-tenant LLM gateway", hours: 8, roles: ["AIE", "FDE"] },
        { id: "p8t4", title: "FDE case and decomposition interviews: vague customer problem to a plan", hours: 4, roles: ["FDE"] },
        { id: "p8t5", title: "Behavioural: 8 to 10 STAR stories from your 20 years (leadership, conflict, customer impact)", hours: 4, roles: ["AIE", "FDE"] },
        { id: "p8t6", title: "Resume, LinkedIn and GitHub polish; target list and applications", hours: 2, roles: ["AIE", "FDE"] },
        { id: "p8t7", title: "Mock interviews with peers (swap with other people preparing)", hours: 4, roles: ["AIE", "FDE"] }
      ],
      resources: [
        { id: "p8v1", title: "ByteByteGo: System Design Interview, a step-by-step guide", url: "https://www.youtube.com/watch?v=i7twT3x5yv8", type: "Video", format: "video", cost: "Free", priority: "core", note: "Short framework video. Then browse the channel for topics." },
        { id: "p8r1", title: "NeetCode roadmap (NeetCode 150 with free video solutions)", url: "https://neetcode.io/roadmap", type: "Video + practice", format: "video", cost: "Free", priority: "core", start: true, note: "The free roadmap and videos are enough. Skip the Pro plan." },
        { id: "p8r2", title: "Tech Interview Handbook (coding, behavioural, resume)", url: "https://www.techinterviewhandbook.org/", type: "Docs", cost: "Free", priority: "core" },
        { id: "p8r3f", title: "Chip Huyen: Building A Generative AI Platform (GenAI system design)", url: "https://huyenchip.com/2024/07/25/genai-platform.html", type: "Article", cost: "Free", priority: "core", note: "Use it as your mental model for GenAI design rounds." },
        { id: "p8r4f", title: "The System Design Primer", url: "https://github.com/donnemartin/system-design-primer", type: "Docs", cost: "Free", priority: "core" },
        { id: "p8r5f", title: "ByteByteGo YouTube channel (short system design explainers)", url: "https://www.youtube.com/@ByteByteGo", type: "Video", format: "video", cost: "Free", priority: "optional" },
        { id: "p8r6f", title: "Hello Interview: System Design in a Hurry", url: "https://www.hellointerview.com/learn/system-design/in-a-hurry", type: "Docs", cost: "Free", priority: "optional" },
      ],
      project: {
        id: "p8p",
        title: "Portfolio & job-search launch",
        hours: 6,
        description: "Package your work so a hiring manager understands it in two minutes, then start interviewing.",
        deliverables: [
          { id: "p8p1", text: "Portfolio page linking 3 polished repos with READMEs and demo videos" },
          { id: "p8p2", text: "Resume rewritten for AI Engineer and an FDE variant" },
          { id: "p8p3", text: "5 mock interviews logged with notes" },
          { id: "p8p4", text: "First 10 applications sent" }
        ]
      }
    }
  ],
  skills: [
    { id: "s1", name: "Python engineering" },
    { id: "s2", name: "APIs & backend services" },
    { id: "s3", name: "Testing & code quality" },
    { id: "s4", name: "Containers & CI/CD" },
    { id: "s5", name: "Cloud (Azure)" },
    { id: "s6", name: "LLM APIs & prompting" },
    { id: "s7", name: "RAG & retrieval" },
    { id: "s8", name: "Agents & MCP" },
    { id: "s9", name: "Evals & observability" },
    { id: "s10", name: "Customer discovery & demos" },
    { id: "s11", name: "System design" },
    { id: "s12", name: "Coding interviews" },
    { id: "s13", name: "Data engineering & SQL" }
  ]
};
