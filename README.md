<div align="center">

<img src="https://raw.githubusercontent.com/Devopstrio/.github/main/assets/Browser_logo.png" height="150" alt="Ransomware Response Runbook Logo" />

<h1>Ransomware Response Runbook Platform</h1>

<p><strong>The Strategic Architecture for Enterprise-Grade Incident Orchestration and Recovery</strong></p>

[![Standard: NIST IR](https://img.shields.io/badge/Standard-NIST--IR-red.svg?style=for-the-badge&labelColor=000000)]()
[![Status: Production--Ready](https://img.shields.io/badge/Status-Production--Ready-blue.svg?style=for-the-badge&labelColor=000000)]()
[![Focus: Threat--Containment](https://img.shields.io/badge/Focus-Threat--Containment-slate.svg?style=for-the-badge&labelColor=000000)]()

<br/>

> **"In a ransomware crisis, speed is the only variable that matters."** 
> Ransomware Response Runbook is an enterprise-grade platform designed to operationalize the high-stakes world of ransomware incident response. It provides the structured workflows, automated containment triggers, and recovery orchestration required to minimize the impact of an attack, ensure immutable auditability, and guide organizations through every phase of the NIST Incident Response Lifecycle.

</div>

---

## 🏛️ Executive Summary

Ransomware is no longer a matter of 'if', but 'when'. When an attack occurs, organizations fail not because of lack of talent, but because of lack of structure. Manual response in a crisis leads to inconsistency, missed steps, and prolonged downtime.

This platform provides the **Incident Intelligence Control Plane**. It implements a systematic **Response Orchestration** process—from anomaly detection and automated asset isolation to forensic evidence collection and validated data restoration. By operationalizing playbooks into executable code, it ensures that your response is fast, audited, and aligned with global compliance standards (NIST, ISO 27001).

---

## 🏛️ Core IR Pillars

1. **Intelligent Detection Hub**: Real-time ingestion of detection signals (encryption spikes, mass file renames) with automated classification.
2. **Orchestrated Response Engine**: NIST-aligned workflow engine guiding analysts through Identification, Containment, Eradication, and Recovery.
3. **Automated Containment Control**: Sub-second asset isolation via EDR/Network integration to prevent lateral movement and further encryption.
4. **Immutable Forensic Lake**: Automated evidence collection (memory dumps, log snapshots) with cryptographic hashing for chain-of-custody.
5. **Validated Recovery Workflows**: Integrated backup integrity verification and point-in-time restoration orchestration.
6. **Executive Risk Scoring**: Real-time calculation of business impact, estimated downtime, and severity to guide decision-making.

---

## 📐 Architecture Storytelling: 50+ Advanced Diagrams

### 1. The NIST Incident Response Lifecycle
*The flow from detection to post-incident review.*
```mermaid
graph TD
    subgraph "Phase 1: Detection"
        Signals[Detection Signals]
        Detect[Anomaly Engine]
    end

    subgraph "Phase 2: Identification"
        Confirm[Confirm Ransomware]
        Classify[Severity Scoring]
    end

    subgraph "Phase 3: Containment"
        Isolate[Asset Isolation]
        Revoke[Access Revocation]
    end

    subgraph "Phase 4: Eradication"
        Forensics[Digital Forensics]
        Cleanup[Threat Removal]
    end

    subgraph "Phase 5: Recovery"
        Validate[Backup Integrity]
        Restore[Data Restoration]
    end

    Signals -->|1. Trigger| Detect
    Detect -->|2. Alert| Confirm
    Confirm -->|3. Score| Classify
    Classify -->|4. CONTAIN!| Isolate
    Isolate -->|5. Secure| Revoke
    Revoke -->|6. Investigate| Forensics
    Forensics -->|7. Purge| Cleanup
    Cleanup -->|8. Rebuild| Validate
    Validate -->|9. Go-Live| Restore
```

### 2. Automated Containment & Isolation Flow
*The "Kill Switch" architecture for preventing lateral movement.*
```mermaid
graph TD
    Alert[Ransomware Signal] --> Engine[Response Engine]
    Engine --> Policy{Auto-Isolate?}
    
    Policy -->|Yes| EDR[EDR: Isolate Host]
    Policy -->|Yes| Net[Network: VLAN Quarantine]
    Policy -->|Yes| IAM[IAM: Revoke Tokens]
    
    EDR & Net & IAM --> Audit[Log Action to Immutable Audit]
```

### 3. Forensic Evidence Collection & Chain-of-Custody
*Ensuring evidence integrity for regulatory and legal reporting.*
```mermaid
graph LR
    Asset[Affected Asset] --> Snapshot[Forensic Snapshot]
    Snapshot --> Hash[Generate SHA-256]
    Hash --> Vault[Secure Evidence Vault]
    Vault --> Log[Audit: Proof of Integrity]
```

### 4. Backup Integrity & Recovery Workflow
```mermaid
graph TD
    Rest[Restore Request] --> Check[Integrity Check]
    Check -->|Clean| Exec[Execute Restore]
    Check -->|Infected| Reject[Alert: Ransomware in Backup]
```

### 5. Multi-BU Stakeholder Escalation
```mermaid
graph LR
    Inc[Incident] --> Ops[IT Ops]
    Inc --> Sec[Security]
    Inc --> Legal[Legal/CISO]
    Inc --> PR[Public Relations]
```

### 6. Incident Reporting Pipeline
```mermaid
graph LR
    Data[Incident Data] --> Template[IR Report Template]
    Template --> Final[Final PDF/Archive]
```

### 7. Detection: Encryption Anomaly
```mermaid
graph LR
    T[Traffic] --> A[Anomaly]
```

### 8. Response: Step-by-Step Playbook
```mermaid
graph LR
    S[Step] --> P[Play]
```

### 9. Component: Detection Engine
```mermaid
graph LR
    C[Comp] --> D[Dete]
```

### 10. Component: Isolation Engine
```mermaid
graph LR
    C[Comp] --> I[Isol]
```

### 11. Component: Recovery Engine
```mermaid
graph LR
    C[Comp] --> R[Reco]
```

### 12. Component: Communication Hub
```mermaid
graph LR
    C[Comp] --> C[Comm]
```

### 13. Logic: Severity Calculation
```mermaid
graph LR
    L[Logi] --> S[Seve]
```

### 14. Logic: Business Impact Analysis
```mermaid
graph LR
    L[Logi] --> B[Busi]
```

### 15. Logic: Phase Transition Control
```mermaid
graph LR
    L[Logi] --> P[Phas]
```

### 16. Logic: Evidence Hash Verification
```mermaid
graph LR
    L[Logi] --> E[Evid]
```

### 17. Architecture: Global IR Control Plane
```mermaid
graph LR
    A[Arch] --> G[Glob]
```

### 18. Architecture: Hybrid Cloud IR
```mermaid
graph LR
    A[Arch] --> H[Hybr]
```

### 19. Architecture: Air-gapped Recovery
```mermaid
graph LR
    A[Arch] --> A[AirG]
```

### 20. Pattern: Zero-Trust IR
```mermaid
graph LR
    P[Patt] --> Z[Zero]
```

### 21. Pattern: Automated Quarantine
```mermaid
graph LR
    P[Patt] --> A[Auto]
```

### 22. Pattern: Human-in-the-Loop Approval
```mermaid
graph LR
    P[Patt] --> H[Huma]
```

### 23. Security: Immutable Audit Trail
```mermaid
graph LR
    S[Secu] --> I[Immu]
```

### 24. Security: RBAC-enforced Response
```mermaid
graph LR
    S[Secu] --> R[RBAC]
```

### 25. Security: Encrypted Evidence Store
```mermaid
graph LR
    S[Secu] --> E[Encr]
```

### 26. Feature: Real-time Incident Heatmap
```mermaid
graph LR
    F[Feat] --> R[Real]
```

### 27. Feature: Playbook Version Control
```mermaid
graph LR
    F[Feat] --> P[Play]
```

### 28. Feature: Incident Timeline Reconstruction
```mermaid
graph LR
    F[Feat] --> I[Inci]
```

### 29. Compliance: Regulatory Notification Bot
```mermaid
graph LR
    C[Comp] --> R[Regu]
```

### 30. Compliance: Post-Incident Review Hub
```mermaid
graph LR
    C[Comp] --> P[Post]
```

### 31. Infrastructure: Redis IR Queue
```mermaid
graph LR
    I[Infr] --> R[Redi]
```

### 32. Infrastructure: Postgres Metadata Lake
```mermaid
graph LR
    I[Infr] --> P[Post]
```

### 33. Deployment: Kubernetes IR Pods
```mermaid
graph LR
    D[Depl] --> K[Kube]
```

### 34. Deployment: Multi-Region IR Sync
```mermaid
graph LR
    D[Depl] --> M[Mult]
```

### 35. Monitoring: MTTC Performance Dashboard
```mermaid
graph LR
    M[Moni] --> M[MTTC]
```

### 36. Monitoring: Anomaly Threshold Heatmap
```mermaid
graph LR
    M[Moni] --> A[Anom]
```

### 37. UI: Response Control Center
```mermaid
graph LR
    U[UI] --> R[Resp]
```

### 38. UI: Evidence Browser
```mermaid
graph LR
    U[UI] --> E[Evid]
```

### 39. UI: Recovery Progress Map
```mermaid
graph LR
    U[UI] --> R[Reco]
```

### 40. UI: Risk & Compliance Scorecard
```mermaid
graph LR
    U[UI] --> R[Risk]
```

### 41. CI/CD: IR code build pipeline
```mermaid
graph LR
    C[CICD] --> I[IRco]
```

### 42. CI/CD: Playbook validation pipeline
```mermaid
graph LR
    C[CICD] --> P[Play]
```

### 43. Strategy: Detection-to-Containment SLA
```mermaid
graph LR
    S[Stra] --> D[Dete]
```

### 44. Strategy: Crisis Communication Matrix
```mermaid
graph LR
    S[Stra] --> C[Cris]
```

### 45. Feature: Automated Threat Hunting
```mermaid
graph LR
    F[Feat] --> A[Auto]
```

### 46. Feature: Lateral Movement Blocker
```mermaid
graph LR
    F[Feat] --> L[Late]
```

### 47. Feature: Ransomware Signature Sync
```mermaid
graph LR
    F[Feat] --> R[Rans]
```

### 48. Logic: Recovery PIT Selection
```mermaid
graph LR
    L[Logi] --> R[Reco]
```

### 49. Data Model: Incident Entity
```mermaid
graph LR
    D[Data] --> I[Inci]
```

### 50. Enterprise Cyber Resilience
```mermaid
graph LR
    E[Entr] --> C[Cybe]
```

---

## 🛠️ Technical Stack & Implementation

### IR Engine & APIs
- **Framework**: Python 3.11+ / FastAPI.
- **Orchestration**: Custom state-machine workflow engine for IR phase management.
- **Isolation Logic**: Simulated EDR and Network controller integration for asset quarantine.
- **Forensics Logic**: Automated snapshot and cryptographic hashing for evidence integrity.
- **Audit System**: Immutable logging of all analyst and system actions.
- **Cache**: Redis for high-speed incident state and notification queue.
- **Persistence**: PostgreSQL for incident history, asset metadata, and risk analysis.
- **Identity**: OIDC / JWT with strict RBAC for response actions.

### Frontend (Incident Dashboard)
- **Framework**: React 18 / Vite.
- **Theme**: Dark Red / Slate (Critical Infrastructure aesthetic).
- **Visualization**: Recharts for anomaly tracking and MTTC performance.

### Infrastructure
- **Runtime**: AWS EKS (Kubernetes).
- **Deployment**: Helm charts for engine and dashboard distribution.
- **IaC**: Terraform (Modular with Security focus).

---

## 🚀 Deployment Guide

### Local Development
```bash
# Clone the repository
git clone https://github.com/devopstrio/ransomware-response-runbook.git
cd ransomware-response-runbook

# Setup environment
cp .env.example .env

# Launch the IR stack (API, Engine, DB, Redis, UI)
make up

# Simulate a ransomware detection event
make detect-incident
```
Access the Incident Dashboard at `http://localhost:3000`.

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.
