# Plano de Implementação: AI Operational Governance Platform

Este documento detalha a estratégia para construir a fundação arquitetural da plataforma "AI Operational Governance Platform", evoluindo do atual PMO Hub para uma solução enterprise robusta, escalável e segura.

## Objetivos
- Transição para uma arquitetura full-stack (NestJS + Next.js).
- Implementação de motor de eventos (Event-Driven) com Redis/BullMQ.
- Integração profunda com ecossistema Microsoft 365 (Graph API).
- Motor de auditoria documental assistido por IA.
- Governança e segurança enterprise (RBAC, Multi-tenant, SSO).

## Arquitetura Proposta

### Estrutura de Pastas (Monorepo/Modular)
Adotaremos uma estrutura organizada para facilitar a escalabilidade:
- `/apps/api`: Backend NestJS (Core, Business Logic).
- `/apps/web`: Frontend Next.js (Dashboard, UI/UX).
- `/packages/common`: Tipagens, DTOs e utilitários compartilhados.
- `/infrastructure`: Docker, Nginx, Scripts de DB.

### Diagrama de Arquitetura

```mermaid
graph TD
    subgraph "Microsoft 365"
        Graph[Microsoft Graph API]
        Entra[Microsoft Entra ID]
        SharePoint[SharePoint / OneDrive]
    end

    subgraph "Frontend (Next.js)"
        UI[Dashboard / UI]
        ReactFlow[React Flow Timeline]
        TipTap[Editor TipTap]
    end

    subgraph "Backend (NestJS)"
        API[API Core]
        Auth[Auth Service]
        EventEngine[Event Engine - BullMQ]
        Audit[Audit Service]
        AI[AI Compliance Engine]
    end

    subgraph "Persistência & Infra"
        DB[(PostgreSQL + pgvector)]
        Redis[(Redis)]
    end

    UI --> API
    API --> Auth
    Auth --> Entra
    API --> Graph
    Graph --> SharePoint
    API --> EventEngine
    EventEngine --> Redis
    API --> Audit
    Audit --> DB
    API --> AI
    AI --> Provider[OpenAI / Azure / OpenRouter]
```

## Proposta de Mudanças

### 1. Fundação Backend (NestJS)
Criaremos a estrutura base do NestJS com os seguintes módulos:
- **AuthModule**: Integração com Microsoft Entra ID e JWT.
- **ProjectModule**: Gerenciamento do contexto central (Core Project Context).
- **EventModule**: Engine orientada a eventos usando BullMQ e Redis.
- **AuditModule**: Registro de logs de auditoria e histórico operacional.
- **AIModule**: Camada de IA desacoplada (Provider-based: Azure/OpenAI).

### 2. Fundação Frontend (Next.js)
Setup do Next.js com foco em produtividade e design premium:
- **Shadcn/ui & Tailwind**: Design system consistente.
- **React Flow**: Visualização de timelines e fluxos operacionais.
- **Tiptap**: Editor rico para atas e documentos.
- **TanStack Query**: Gerenciamento de estado e cache de dados.

### 3. Banco de Dados & IA
- **PostgreSQL + pgvector**: Armazenamento de dados estruturados e embeddings para busca semântica no contexto do projeto.
- **Prisma/TypeORM**: ORM para gestão de banco de dados.

### 4. Integração Microsoft 365
- Implementação do fluxo OAuth2 para Microsoft Graph.
- Webhooks para monitorar OneDrive/SharePoint.

## Plano de Execução (Passo a Passo)

### [FASE 1] Setup de Infraestrutura e Pastas
1. Criar estrutura de pastas `/apps/api` e `/apps/web`.
2. Configurar `docker-compose.yml` (PostgreSQL, Redis).
3. Configurar TypeScript e Shared Packages.

### [FASE 2] Backend Core & Event Engine
1. Inicializar NestJS.
2. Implementar `EventEngine` com BullMQ.
3. Definir Entidade `Project` com contexto persistente.

### [FASE 3] Frontend & UI Shell
1. Inicializar Next.js.
2. Configurar Layout Enterprise (Sidebar, Topbar).
3. Integrar Shadcn/ui.

### [FASE 4] IA & Auditoria
1. Implementar `AIComplianceEngine` (Provider Pattern).
2. Criar lógica de auditoria documental básica.

## Verificação e Qualidade
- **Testes Automatizados**: Unitários no NestJS e E2E no Next.js.
- **Observabilidade**: Logs estruturados com Winston/Pino e Correlation IDs.

---
> [!IMPORTANT]
> A transição será feita de forma incremental. Manteremos os arquivos atuais em uma pasta `legacy` para referência de regras de negócio e templates de documentos já existentes.

## Perguntas Abertas
1. Deseja utilizar um monorepo real (ex: Turborepo/Nx) ou apenas pastas separadas dentro do repositório atual?
2. Qual o tenant ID de teste para a integração Microsoft 365?
3. Prefere Prisma ou TypeORM para o backend NestJS?
