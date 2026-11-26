FROM python:3.12-slim

WORKDIR /app

ENV PORT=5001

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .
COPY template/ ./template/
COPY stattic/ ./stattic/

EXPOSE 5001


CMD ["python", "app.py"]
