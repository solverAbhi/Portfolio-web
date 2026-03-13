# Portfolio Deployment Guide

Your complete portfolio code is ready! Here are multiple ways to deploy it for FREE or at low cost.

## 📁 Code Structure

```
/app/
├── frontend/          # React application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env          # Contains REACT_APP_BACKEND_URL
├── backend/          # FastAPI application
│   ├── server.py
│   ├── routes/
│   ├── models/
│   ├── requirements.txt
│   └── .env          # Contains MONGO_URL, DB_NAME
└── contracts.md      # API documentation
```

---

## 🚀 Deployment Options (FREE/Low Cost)

### Option 1: Vercel (Frontend) + Render (Backend) - **RECOMMENDED** 
**Cost: FREE for both**

#### Frontend on Vercel:
1. **Download your frontend code:**
   - Copy entire `/app/frontend` folder to your local machine
   
2. **Push to GitHub:**
   ```bash
   cd frontend
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

3. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub repo
   - Framework: Create React App
   - Root Directory: `./`
   - Build Command: `yarn build`
   - Output Directory: `build`
   - **Environment Variables:**
     - `REACT_APP_BACKEND_URL` = `<your-backend-url-from-render>`

#### Backend on Render:
1. **Prepare backend code:**
   - Copy entire `/app/backend` folder
   - Create a `render.yaml` file (see below)

2. **Create render.yaml in backend folder:**
   ```yaml
   services:
     - type: web
       name: portfolio-backend
       env: python
       buildCommand: "pip install -r requirements.txt"
       startCommand: "uvicorn server:app --host 0.0.0.0 --port $PORT"
       envVars:
         - key: MONGO_URL
           value: <your-mongodb-connection-string>
         - key: DB_NAME
           value: portfolio_db
         - key: CORS_ORIGINS
           value: "*"
   ```

3. **Deploy to Render:**
   - Push backend to GitHub
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect GitHub repo
   - Render will auto-deploy!

#### MongoDB Atlas (FREE):
1. Go to [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster (512MB - sufficient for portfolio)
3. Get connection string
4. Update `MONGO_URL` in Render environment variables

---

### Option 2: Netlify (Frontend) + Railway (Backend)
**Cost: FREE tier available**

#### Frontend on Netlify:
1. Push frontend code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import from Git"
4. Build settings:
   - Build command: `yarn build`
   - Publish directory: `build`
5. Add environment variable: `REACT_APP_BACKEND_URL`

#### Backend on Railway:
1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your backend repo
4. Railway auto-detects Python
5. Add environment variables in Railway dashboard

---

### Option 3: Full Stack on Railway
**Cost: FREE $5 credit/month**

1. Push entire project to GitHub (frontend + backend)
2. Deploy both services on Railway
3. Use Railway's internal networking

---

### Option 4: AWS/GCP/Azure Free Tier
**Cost: FREE for 12 months**

- AWS EC2 t2.micro (750 hours/month free)
- Google Cloud Run (2M requests/month free)
- Azure App Service (10 apps free)

---

## 📥 How to Download Your Code

### Method 1: Using Emergent UI
1. In the Emergent interface, you can download files
2. Select the entire `/app` folder
3. Download as ZIP

### Method 2: Using Command Line (if you have terminal access)
```bash
# Create a zip of your entire project
cd /app
tar -czf portfolio-backup.tar.gz frontend/ backend/ contracts.md

# The file will be at /app/portfolio-backup.tar.gz
```

### Method 3: Copy Files Directly
You can copy-paste individual files from the Emergent editor to your local machine.

---

## 🔧 Environment Variables to Set

### Frontend (.env):
```env
REACT_APP_BACKEND_URL=<your-deployed-backend-url>
```

### Backend (.env):
```env
MONGO_URL=<your-mongodb-connection-string>
DB_NAME=portfolio_db
CORS_ORIGINS=*
```

---

## 🗄️ MongoDB Options

1. **MongoDB Atlas** (FREE - RECOMMENDED)
   - 512MB storage free forever
   - [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas)

2. **Railway MongoDB** (included in free tier)
   - Built-in MongoDB addon

3. **Render PostgreSQL** (FREE alternative)
   - 256MB free database
   - Would need to modify code to use PostgreSQL

---

## 📝 Deployment Checklist

- [ ] Frontend code downloaded
- [ ] Backend code downloaded
- [ ] MongoDB database created (Atlas/Railway)
- [ ] Backend deployed and URL obtained
- [ ] Frontend environment variable updated with backend URL
- [ ] Frontend deployed
- [ ] Test contact form submission
- [ ] Verify all pages load correctly

---

## 🆘 Need Help?

### Common Issues:

1. **CORS Errors:**
   - Make sure backend `CORS_ORIGINS` includes your frontend URL
   - Or use `*` for development

2. **Environment Variables Not Loading:**
   - Restart deployment after adding env vars
   - Check spelling (case-sensitive!)

3. **MongoDB Connection Failed:**
   - Whitelist all IPs (0.0.0.0/0) in MongoDB Atlas
   - Check connection string format

4. **Build Fails:**
   - Ensure Node.js version 16+ (for frontend)
   - Ensure Python 3.9+ (for backend)

---

## 💰 Cost Comparison

| Platform | Frontend | Backend | Database | Total/Month |
|----------|----------|---------|----------|-------------|
| **Vercel + Render + Atlas** | FREE | FREE | FREE | **$0** |
| **Netlify + Railway + Atlas** | FREE | FREE | FREE | **$0** |
| **Full Stack Railway** | FREE | FREE | FREE | **$0** (with $5 credit) |
| **Emergent Native** | Included | Included | Included | **Points** |

---

## 🎯 Recommended Stack for You

**Vercel (Frontend) + Render (Backend) + MongoDB Atlas (Database)**

**Why?**
- ✅ Completely FREE
- ✅ Easy to deploy
- ✅ Auto-scaling
- ✅ Great performance
- ✅ CI/CD included
- ✅ Custom domain support

---

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Setup](https://www.mongodb.com/docs/atlas/getting-started/)
- [Railway Guide](https://docs.railway.app/)

---

**Your portfolio is production-ready! Choose any platform above and deploy in under 15 minutes. Good luck! 🚀**
