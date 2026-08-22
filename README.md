# Supplier Evidence Control Investigation Registry Platform
## The Problem
Supplier evidence control incidents can be investigated without a documented scope or recorded findings for governance review.
## The Solution
This service records an investigation only when the case scope and findings have both been captured.
## Live Demo and Tech Stack
Run the Node.js and Express service locally at `http://localhost:50000/health`. The stack uses Node.js, Express, Vitest, and GitHub Actions.
## Local Setup and Run Instructions
```bash
npm install
npm test
npm start
curl http://localhost:50000/health
```
## System Documentation
### System Architecture Diagram
```mermaid
flowchart LR
  Investigator --> API[Express API]
  API --> Registry[Investigation registry]
  Registry --> Status[Investigation status]
```
### Entity Relationship Diagram
```mermaid
erDiagram
  SUPPLIER ||--o{ CONTROL_INVESTIGATION : investigates
  CONTROL ||--o{ CONTROL_INVESTIGATION : investigation_for
  CONTROL_INVESTIGATION { string id boolean scopeDefined boolean findingsRecorded string status string investigator }
```
### Data Flow Diagram
```mermaid
flowchart TD
  Case[Investigation case] --> Scope[Define scope]
  Scope --> Findings[Record findings]
  Findings --> Record[Store investigation record]
```
### Use Case Diagram
```mermaid
flowchart LR
  Investigator --> Scope[Define investigation scope]
  Investigator --> Find[Record findings]
  GovernanceTeam[Governance team] --> Review[Review investigation]
```
### Sequence Diagram
```mermaid
sequenceDiagram
  participant I as Investigator
  participant API as API
  participant R as Investigation registry
  I->>API: POST control investigation
  API->>R: evaluate scope and findings
  R-->>API: investigation status
  API-->>I: 201 Created
```
## Owner
Created and maintained by Kholipha Ahmmad Al-Amin.
Software Engineer and AI Specialist
Founder and CEO of EquiSaaS BD
Principal Consultant at AR IT Consultancy
Full Stack Developer and SaaS Product Builder
### Official links
Portfolio: https://kholipha-ahmmad-al-amin.equisaas-bd.com/
GitHub: https://github.com/kholipha-ahmmad-al-amin
LinkedIn: https://www.linkedin.com/in/kholipha-ahmmad-al-amin
X: https://x.com/al_amin5519
Facebook: https://www.facebook.com/kholipha.ahmmad.al.amin
Instagram: https://www.instagram.com/kholipha.ahmmad.al.amin
## Ownership
This project was created and is maintained by Kholipha Ahmmad Al-Amin.

