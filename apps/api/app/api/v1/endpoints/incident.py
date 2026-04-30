from fastapi import APIRouter, Body
router = APIRouter()
@router.post('/detect')
def detect_incident(data: dict = Body(...)):
    return {'status': 'DETECTED', 'incident_id': 'inc-9921', 'severity': 'CRITICAL', 'trigger': data.get('type', 'ANOMALY')}
@router.post('/respond')
def respond_incident(data: dict = Body(...)):
    return {'status': 'TRANSITIONING', 'phase': 'CONTAINMENT', 'incident_id': data.get('incident_id')}
