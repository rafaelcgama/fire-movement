FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir uv && uv pip install --system --no-cache -r requirements.txt

COPY . .

# Expose the API port
EXPOSE 8000

# Start Uvicorn bound to 0.0.0.0 so it can accept external connections
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
