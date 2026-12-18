from fastapi import FastAPI
from models import LogBatch,AnomalyResponse
from sklearn.ensemble import IsolationForest

app=FastAPI()

@app.get('/health')
def health_check():
    return {'status': 'ok'}

@app.post('/detect-anomaly',response_model=AnomalyResponse)
def detect_anomaly(log:LogBatch):
    if(len(log.logs)<5):
        return AnomalyResponse(
            is_anomaly=False,
            severity="low",
            summary="Not enough logs yet to compare against normal traffic."
        )
    features=[[item.latencyMs,item.statusCode] for item in log.logs]
    # contamination means 15% should be outliers and rest 85% closer
    model=IsolationForest(contamination=0.15,random_state=42)
    predictions=model.fit_predict(features)

    has_oddvalues=-1 in predictions
    has_500_statuscode=any(item.statusCode>=500 for item in log.logs)
    has_latency_spike=any(item.latencyMs>500 for item in log.logs)

    if has_oddvalues and (has_500_statuscode or has_latency_spike):
        severity="high" if has_500_statuscode else "medium"
        summary=(
            f"Anomaly detected in {log.logs[0].serviceName}: "
            f"5xx error={has_500_statuscode}, latency spike (>500ms)={has_latency_spike}."
        )
        return AnomalyResponse(
            is_anomaly=True,
            severity=severity,
            summary=summary
        )

    return AnomalyResponse(
        is_anomaly=False,
        severity="low",
        summary="Traffic looks healthy and within normal range."
    )