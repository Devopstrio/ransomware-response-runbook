import sys
import argparse
from core.response.engine import IncidentOrchestrator, ResponsePhase

def run_simulation(trigger_type: str):
    orchestrator = IncidentOrchestrator()
    
    print(f"--- Ransomware Response Intelligence Simulation ---")
    print(f"Trigger: {trigger_type}")
    
    # 1. Detection & Identification
    print(f"Detection Engine triggering for {trigger_type}...")
    inc = orchestrator.create_incident(trigger_type, "CRITICAL", ["srv-finance-01", "wkstn-ir-02"])
    print(f"[SUCCESS] Incident Created: {inc['id']}")
    
    # 2. Transition to Containment
    print(f"SOC Analyst 'SOC_01' initiating containment...")
    orchestrator.transition_phase(inc['id'], ResponsePhase.CONTAINMENT, "SOC_01")
    print(f"[SUCCESS] Current Phase: {orchestrator.incidents[inc['id']]['phase']}")
    
    # 3. Simulate Isolation
    print(f"Orchestrating asset isolation for: {inc['assets']}...")
    for asset in inc['assets']:
        print(f"  -> Asset {asset}: ISOLATED via EDR Simulation")
        
    # 4. Audit Log Check
    print(f"\n[AUDIT TRAIL]")
    for entry in orchestrator.audit_logs:
        print(f"  [{entry['timestamp']}] {entry['actor']}: {entry['action']}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--type", default="FILE_ENCRYPTION_SPIKE")
    args = parser.parse_args()
    run_simulation(args.type)
