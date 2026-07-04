# Use the official lightweight Python image
FROM python:3.11-slim as builder

# Prevent Python from writing pyc files and buffering stdout/stderr
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Install build dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# Final stage
FROM python:3.11-slim

WORKDIR /app

# Copy installed packages from builder
COPY --from=builder /root/.local /root/.local
ENV PATH=/root/.local/bin:$PATH

# Configure environment path
ENV PYTHONPATH=/app/src

# Copy application source code
COPY src/ ./src/

# Expose default functions-framework port
EXPOSE 8080

# Run functions-framework development server
CMD ["functions-framework", "--target=manage_vault_android", "--source=src/secure_fetch/main.py", "--port=8080", "--debug"]
