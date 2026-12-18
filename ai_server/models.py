from pydantic import BaseModel

class LogItem(BaseModel):
    serviceName:str
    endpoint:str
    method:str
    statusCode:int
    latencyMs:float
    errorMessage:str | None = None

class LogBatch(BaseModel):
    logs:list[LogItem]  

class AnomalyResponse(BaseModel):
    is_anomaly:bool
    severity:str
    summary:str