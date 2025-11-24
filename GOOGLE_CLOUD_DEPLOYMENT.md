# Deploying to Google Cloud Platform

## Prerequisites
1. Google Cloud account
2. `gcloud` CLI installed
3. Project created in GCP console

## Step 1: Install Google Cloud SDK
```bash
# Mac
brew install google-cloud-sdk

# Windows
# Download from: https://cloud.google.com/sdk/docs/install

# Linux
curl https://sdk.cloud.google.com | bash
```

## Step 2: Initialize and Login
```bash
gcloud init
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

## Step 3: Enable Required APIs
```bash
gcloud services enable cloudbuild.googleapis.com
gcloud services enable run.googleapis.com
gcloud services enable sqladmin.googleapis.com
```

## Step 4: Create Cloud SQL Instance (Optional)
```bash
# Create PostgreSQL instance
gcloud sql instances create furniture-store-db \
    --database-version=POSTGRES_14 \
    --tier=db-f1-micro \
    --region=us-central1

# Create database
gcloud sql databases create visual_merchandiser \
    --instance=furniture-store-db

# Create user
gcloud sql users create app_user \
    --instance=furniture-store-db \
    --password=YOUR_SECURE_PASSWORD
```

## Step 5: Deploy Backend to Cloud Run

### Create Dockerfile (already included)
```bash
cd backend
```

The `Dockerfile` should contain:
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD exec gunicorn --bind :$PORT --workers 1 --threads 8 --timeout 0 app:app
```

### Deploy
```bash
# Build and deploy
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/ai-visual-merchandiser-backend

gcloud run deploy ai-visual-merchandiser-backend \
    --image gcr.io/YOUR_PROJECT_ID/ai-visual-merchandiser-backend \
    --platform managed \
    --region us-central1 \
    --allow-unauthenticated \
    --set-env-vars GEMINI_API_KEY=YOUR_GEMINI_KEY,USE_CLOUD_SQL=false
```

## Step 6: Deploy Frontend to Firebase Hosting

### Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Initialize Firebase
```bash
cd frontend
firebase login
firebase init hosting
```

### Update API Base URL
In `frontend/src/components/*.js`, update:
```javascript
const API_BASE = 'https://YOUR_BACKEND_URL/api';
```

### Build and Deploy
```bash
npm run build
firebase deploy --only hosting
```

## Step 7: Connect to Cloud SQL (If Using Database)

### Update backend/.env
```env
USE_CLOUD_SQL=true
DB_USER=app_user
DB_PASSWORD=YOUR_SECURE_PASSWORD
DB_NAME=visual_merchandiser
DB_HOST=/cloudsql/YOUR_PROJECT_ID:us-central1:furniture-store-db
```

### Redeploy with Cloud SQL
```bash
gcloud run deploy ai-visual-merchandiser-backend \
    --image gcr.io/YOUR_PROJECT_ID/ai-visual-merchandiser-backend \
    --add-cloudsql-instances YOUR_PROJECT_ID:us-central1:furniture-store-db \
    --set-env-vars USE_CLOUD_SQL=true,DB_USER=app_user,DB_PASSWORD=YOUR_PASSWORD
```

## Step 8: Run Database Migrations
```bash
# SSH into Cloud Run or run locally with Cloud SQL proxy
python migrate_db.py
```

## Cost Estimates (Monthly)
- Cloud Run (Backend): $5-20 (based on usage)
- Firebase Hosting (Frontend): Free (up to 10GB)
- Cloud SQL (db-f1-micro): ~$10
- Total: ~$15-30/month

## Monitoring
```bash
# View logs
gcloud run services logs read ai-visual-merchandiser-backend

# View metrics
gcloud monitoring dashboards list
```

## Environment Variables in Cloud Run
Set via console or CLI:
```bash
gcloud run services update ai-visual-merchandiser-backend \
    --set-env-vars GEMINI_API_KEY=xxx,OMNIVERSE_ENABLED=false
```

## CORS Configuration
If frontend and backend on different domains, update `backend/app.py`:
```python
CORS(app, origins=['https://your-frontend-domain.web.app'])
```

## Troubleshooting
1. **Cloud Run timeout**: Increase timeout with `--timeout 300`
2. **CORS errors**: Check CORS configuration in app.py
3. **Database connection**: Use Cloud SQL Proxy for local testing
4. **Memory issues**: Increase memory with `--memory 512Mi`

## Production Checklist
- [ ] Set `SECRET_KEY` to random value in .env
- [ ] Enable HTTPS only
- [ ] Set up Cloud SQL backups
- [ ] Configure monitoring alerts
- [ ] Set up CI/CD with Cloud Build
- [ ] Enable Cloud Armor for DDoS protection
- [ ] Set resource limits on Cloud Run
- [ ] Use Secret Manager for API keys
