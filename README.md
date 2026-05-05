<div align="center">

<img src="https://raw.githubusercontent.com/Devopstrio/.github/main/assets/Browser_logo.png" height="150" alt="Ransomware Response Runbook Logo" />

<h1>Ransomware Response Runbook Platform</h1>

<p><strong>The Strategic Architecture for Enterprise-Grade Incident Orchestration and Cyber Resilience.</strong></p>

[![Standard: NIST IR](https://img.shields.io/badge/Standard-NIST--IR-red.svg?style=for-the-badge&labelColor=000000)]()
[![Status: Production--Ready](https://img.shields.io/badge/Status-Production--Ready-blue.svg?style=for-the-badge&labelColor=000000)]()
[![Focus: Threat--Containment](https://img.shields.io/badge/Focus-Threat--Containment-slate.svg?style=for-the-badge&labelColor=000000)]()

<br/>

> **"In a ransomware crisis, speed is the only variable that matters."** 
> **Ransomware Response Runbook** is an enterprise-grade platform designed to operationalize the high-stakes world of ransomware incident response. It provides the structured workflows, automated containment triggers, and recovery orchestration required to minimize the impact of an attack and ensure immutable auditability.

</div>

---

## 🏛️ Executive Summary

Ransomware is no longer a matter of 'if', but 'when'. When an attack occurs, organizations often fail not because of a lack of talent, but because of a lack of structured orchestration during the "Golden Hour" of the incident. Manual response in a crisis leads to inconsistency, missed containment steps, and prolonged downtime that exponentially increases the cost of recovery.

This platform provides the **Incident Intelligence Control Plane**. It implements a systematic **Response Orchestration** framework, enabling Security Operations (SOC) and Incident Response (IR) teams to manage cyber-crises as a first-class citizen. By automating the isolation of infected assets and the verification of clean-room recovery environments, we ensure that every organizational response is fast, audited for compliance, and architected for maximum cyber-resilience.

---

## 📐 Architecture Storytelling: Principal Reference Models

### 1. Principal Architecture: Global Ransomware Response & Cyber Resilience Plane
This diagram illustrates the end-to-end flow from ransomware detection to automated containment, forensic evidence collection, clean-room restoration, and institutional audit logging.

```mermaid
graph LR
    %% Subgraph Definitions
    subgraph DetectionHub["Intelligent Detection Hub"]
        direction TB
        EDR["EDR/XDR Signals (Mass Encryption)"]
        Network["NetFlow Anomaly (Lateral Move)"]
        Storage["Storage Metrics (Entropy Spikes)"]
    end

    subgraph IntelligenceEngine["Incident Intelligence Hub"]
        direction TB
        API["FastAPI IR Gateway"]
        Orchestrator["NIST Phase Manager"]
        Radius["Blast Radius Analyzer"]
        Playbooks["Executable Playbook Library"]
    end

    subgraph ContainmentPlane["Containment & Isolation Hub"]
        direction TB
        Quarantine["Sub-second Asset Isolation"]
        Revocation["Identity/Token Revocation"]
        Microseg["Network Micro-segmentation"]
    end

    subgraph RecoveryPlane["Clean-Room Recovery Hub"]
        direction TB
        CleanRoom["Isolated Forensic VPC"]
        Immutability["Air-Gap Backup Verification"]
        Restoration["Validated Data Restoration"]
    end

    subgraph OperationsHub["Institutional IR Hub"]
        direction TB
        Scorecard["Cyber Response Scorecard"]
        Evidence["Forensic Evidence Lake"]
        Compliance["Regulatory & Legal Reporter"]
    end

    subgraph DevOps["IR-as-Code Orchestration"]
        direction TB
        GitOps["GitOps Response Policies"]
        TF["Terraform Response Modules"]
        Lake["Forensic Incident Metadata Lake"]
    end

    %% Flow Arrows
    DetectionHub -->|1. Trigger Alert| API
    API -->|2. Resolve Playbook| Playbooks
    Playbooks -->|3. Start Orchestration| Orchestrator
    Orchestrator -->|4. Analyze Scope| Radius
    
    Orchestrator -->|5. CONTAIN!| ContainmentPlane
    ContainmentPlane -->|6. Isolate Assets| Quarantine
    Quarantine -->|7. Secure Identity| Revocation
    
    Orchestrator -->|8. Initiate Recovery| RecoveryPlane
    RecoveryPlane -->|9. Verify Backups| Immutability
    Immutability -->|10. Restore Data| CleanRoom
    
    API -->|11. Visualize Velocity| Scorecard
    Scorecard -->|12. Preserve Evidence| Evidence
    
    GitOps -->|13. Push Guardrails| API
    TF -->|14. Provision Hub| IntelligenceEngine
    API -->|15. Archive Incident| Lake

    %% Styling
    classDef detection fill:#f5f5f5,stroke:#616161,stroke-width:2px;
    classDef intel fill:#ffebee,stroke:#b71c1c,stroke-width:2px;
    classDef containment fill:#fff3e0,stroke:#e65100,stroke-width:2px;
    classDef recovery fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px;
    classDef ops fill:#e3f2fd,stroke:#0d47a1,stroke-width:2px;
    classDef devops fill:#fffde7,stroke:#f57f17,stroke-width:2px;

    class DetectionHub detection;
    class IntelligenceEngine intel;
    class ContainmentPlane containment;
    class RecoveryPlane recovery;
    class OperationsHub ops;
    class DevOps devops;
```

### 2. The Ransomware Lifecycle Management Flow
The continuous path of a cyber incident from initial detection and containment to forensic eradication and secure recovery.

```mermaid
graph LR
    Detect["Detect & Confirm"] --> Contain["Isolate & Contain"]
    Contain --> Eradicate["Forensics & Eradicate"]
    Eradicate --> Recover["Validated Recovery"]
    Recover --> Audit["Forensic Audit"]
```

### 3. Isolation & Containment Orchestration Hub
Automated sub-second asset quarantine across EDR, network firewalls, and identity providers to halt the spread of encryption.

```mermaid
graph LR
    Engine["Response Engine"] --> EDR["Isolate Host (EDR)"]
    Engine --> Net["Quarantine VLAN (Network)"]
    Engine --> IAM["Revoke Session (Identity)"]
    EDR & Net & IAM --> Blocked["Lateral Movement Blocked"]
```

### 4. Immutability & Air-Gap Verification Flow
Ensuring that backup sets are cryptographically sound, immutable, and successfully air-gapped before initiating restoration.

```mermaid
graph TD
    Backup["Backup Data"] --> Verify["Integrity Check"]
    Verify -->|Clean| Safe["Mark for Restoration"]
    Verify -->|Infected| Alert["Ransomware in Backup"]
    Safe --> AirGap["Vault Lock Verification"]
```

### 5. Clean-Room Recovery Environment Architecture
Provisioning an isolated forensic VPC to restore data and validate system health before re-integrating with the production network.

```mermaid
graph LR
    Prod["Production Network"] -->|Air-Gap| Room["Clean-Room VPC"]
    Room --> Rest["Restore System"]
    Rest --> Scan["Deep Malware Scan"]
    Scan --> Reconnect["Re-integrate to Prod"]
```

### 6. Blast Radius Analysis Hub
Identifying lateral movement paths and mapping affected organizational units to prioritize containment and business communication.

```mermaid
graph TD
    Patient0["Infected Host"] --> Tracker["Lateral Move Tracker"]
    Tracker --> BU1["BU: Finance (Affected)"]
    Tracker --> BU2["BU: Logistics (Safe)"]
    BU1 --> Alert["Crisis Comms Trigger"]
```

### 7. Institutional Cyber Response Scorecard
Grading organizational performance based on key resilience indicators: Mean-Time-To-Contain (MTTC) and Mean-Time-To-Recover (MTTR).

```mermaid
graph TD
    Post["Resilience Posture: 82%"] --> Risk["Critical Gap: 18%"]
    Post --- C1["Containment (92%)"]
    Post --- C2["Recovery (72%)"]
```

### 8. Identity & RBAC for Incident Governance
Managing fine-grained access to forensic data and containment controls between the incident commander and technical responders.

```mermaid
graph TD
    Cmd["Incident Commander"] --> Strategy["Approval & Strategy"]
    Forensics["Forensic Analyst"] --> Evidence["Evidence Collection"]
    Sre["SRE Responder"] --> Recov["System Restoration"]
```

### 9. Forensic Evidence Preservation Flow
Ensuring the chain of custody for encrypted artifacts and logs through automated snapshotting and cryptographic hashing.

```mermaid
graph LR
    Asset["Infected Asset"] --> Snap["Forensic Snapshot"]
    Snap --> Hash["SHA-256 Hashing"]
    Hash --> Vault["Immutable Evidence Vault"]
```

### 10. IaC Deployment: IR-as-Code Framework
Using Terraform to deploy and manage the versioned distribution of the incident response and containment infrastructure.

```mermaid
graph LR
    HCL["Infrastructure Code"] --> TF["Terraform Apply"]
    TF --> Engine["IR Intelligence Hub"]
    Engine --> Webhooks["Detection Signal Webhooks"]
```

### 11. Metadata Lake for Forensic Incident Audit
Storing long-term records of every attack signal, containment action, and recovery decision for institutional investigation.

```mermaid
graph LR
    Action["Response Action"] --> Stream["Forensic Stream"]
    Stream --> Lake["Incident Metadata Lake"]
    Lake --> Trends["Cyber Resilience Trends"]
```

---

## 🏛️ Core IR Pillars

1.  **Intelligent Detection Hub**: Real-time ingestion of signals like encryption spikes and mass renames with automated classification.
2.  **Orchestrated Response Engine**: Custom workflow engine guiding analysts through the NIST Incident Response lifecycle.
3.  **Automated Containment Control**: Sub-second asset isolation via EDR/Network integration to halt lateral movement.
4.  **Immutable Forensic Lake**: Automated evidence collection with cryptographic hashing for secure chain-of-custody.
5.  **Validated Recovery Workflows**: Integrated backup integrity verification and point-in-time restoration orchestration.
6.  **Executive Risk Scoring**: Real-time calculation of business impact and severity to guide crisis decision-making.

---

## 🛠️ Technical Stack & Implementation

### IR Engine & APIs
*   **Framework**: Python 3.11+ / FastAPI.
*   **Orchestration Engine**: Custom state-machine for managing IR phases (Identification, Containment, Eradication, Recovery).
*   **Containment Hub**: Standardized connectors for EDR (CrowdStrike/SentinelOne) and Network (Palo Alto/Fortinet).
*   **Forensics Logic**: Automated memory/disk snapshotting and SHA-256 evidence hashing.
*   **State Management**: PostgreSQL (Metadata Lake) and Redis (Incident State Cache).

### Incident Dashboard (UI)
*   **Framework**: React 18 / Vite.
*   **Theme**: Dark Red / Slate (Critical Infrastructure aesthetic).
*   **Visualization**: Recharts for anomaly tracking and MTTC/MTTR performance metrics.

### Infrastructure & DevOps
*   **Runtime**: AWS EKS or Azure Kubernetes Service (AKS).
*   **IaC**: Modular Terraform for deploying the IR intelligence hub and response distributions.

---

## 🏗️ IaC Mapping (Module Structure)

| Module | Purpose | Real Services |
| :--- | :--- | :--- |
| **`infrastructure/ir_hub`** | Central management plane | EKS, PostgreSQL, Redis |
| **`infrastructure/containment`** | Isolation and quarantine agents | Lambda, Security Groups, IAM |
| **`infrastructure/recovery`** | Clean-room VPC and backup verify | VPC, AWS Backup, Step Functions |
| **`infrastructure/auditing`** | Forensic evidence sinks | S3 Object Lock, Athena, KMS |

---

## 🚀 Deployment Guide

### Local Principal Environment
```bash
# Clone the ransomware platform
git clone https://github.com/devopstrio/ransomware-response-runbook.git
cd ransomware-response-runbook

# Configure environment
cp .env.example .env

# Launch the IR stack
make up

# Simulate a ransomware detection event
make detect-incident
```

Access the Incident Dashboard at `http://localhost:3000`.

---

## 📜 License
Distributed under the MIT License. See `LICENSE` for more information.

---
<div align="center">
  <p>© 2026 Devopstrio. All rights reserved.</p>
</div>
