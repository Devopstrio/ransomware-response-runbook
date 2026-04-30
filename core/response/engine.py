import uuid
from enum import Enum
from typing import List, Dict, Any
from datetime import datetime

class IncidentStatus(Enum):
    DETECTED = "detected"
    IDENTIFIED = "identified"
    CONTAINED = "contained"
    ERADICATED = "eradicated"
    RECOVERED = "recovered"
    CLOSED = "closed"

class ResponsePhase(Enum):
    PREPARATION = "preparation"
    IDENTIFICATION = "identification"
    CONTAINMENT = "containment"
    ERADICATION = "eradication"
    RECOVERY = "recovery"
    POST_INCIDENT = "post_incident"

class IncidentOrchestrator:
    """Enterprise-grade Incident Response Orchestration Engine."""
    
    def __init__(self):
        self.incidents = {}
        self.audit_logs = []

    def create_incident(self, trigger_type: str, severity: str, affected_assets: List[str]) -> Dict:
        incident_id = str(uuid.uuid4())
        incident = {
            "id": incident_id,
            "status": IncidentStatus.DETECTED.value,
            "phase": ResponsePhase.IDENTIFICATION.value,
            "severity": severity,
            "trigger": trigger_type,
            "assets": affected_assets,
            "created_at": datetime.utcnow().isoformat(),
            "history": [],
            "evidence": []
        }
        self.incidents[incident_id] = incident
        self._log_action(incident_id, "SYSTEM", f"Incident created due to {trigger_type}")
        return incident

    def transition_phase(self, incident_id: str, new_phase: ResponsePhase, actor: str) -> Dict:
        if incident_id not in self.incidents:
            raise ValueError("Incident not found")
        
        old_phase = self.incidents[incident_id]["phase"]
        self.incidents[incident_id]["phase"] = new_phase.value
        self._log_action(incident_id, actor, f"Phase transition: {old_phase} -> {new_phase.value}")
        return self.incidents[incident_id]

    def _log_action(self, incident_id: str, actor: str, action: str):
        log_entry = {
            "timestamp": datetime.utcnow().isoformat(),
            "incident_id": incident_id,
            "actor": actor,
            "action": action
        }
        self.audit_logs.append(log_entry)
        if incident_id in self.incidents:
            self.incidents[incident_id]["history"].append(log_entry)

class IsolationEngine:
    """Handles simulated asset and network isolation workflows."""
    
    def isolate_endpoint(self, asset_id: str) -> Dict:
        # Simulated API call to EDR/Network controller
        return {
            "asset_id": asset_id,
            "status": "ISOLATED",
            "method": "EDR_NETWORK_QUARANTINE",
            "timestamp": datetime.utcnow().isoformat()
        }

    def revoke_access(self, user_id: str) -> Dict:
        # Simulated API call to IAM provider
        return {
            "user_id": user_id,
            "status": "REVOKED",
            "timestamp": datetime.utcnow().isoformat()
        }

if __name__ == "__main__":
    orchestrator = IncidentOrchestrator()
    inc = orchestrator.create_incident("FILE_ENCRYPTION_SPIKE", "CRITICAL", ["srv-sql-01", "wkstn-882"])
    print(f"Created Incident: {inc['id']}")
    orchestrator.transition_phase(inc['id'], ResponsePhase.CONTAINMENT, "SOC_ANALYST_01")
    print(f"Current Phase: {orchestrator.incidents[inc['id']]['phase']}")
