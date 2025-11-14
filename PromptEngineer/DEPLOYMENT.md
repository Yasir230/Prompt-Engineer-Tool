# 🚀 Deployment Guide

This guide will help you deploy the XML Prompt Generator with the backend on Render and frontend on Vercel.

## Architecture

- **Backend (API)**: Deployed on Render
- **Frontend (React App)**: Deployed on Vercel
- **Communication**: Frontend calls backend API via HTTPS

---

## 📋 Prerequisites

1. GitHub account
2. Render account (free): https://render.com
3. Vercel account (free): https://vercel.com
4. Your code pushed to GitHub repository

---

## 🔧 Step 1: Deploy Backend to Render

### 1.1 Create New Web Service

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account if not already connected
4. Select your repository: `Yasir230/Prompt-Engineer-Tool`

### 1.2 Configure Service

Fill in the following settings:

- **Name**: `prompt-engineer-api` (or any name you prefer)
- **Region**: `Oregon (US West)` (or closest to you)
- **Branch**: `main`
- **Root Directory**: `PromptEngineer` (if your code is in a subdirectory)
- **Environment**: `Node`
- **Build Command**: 
  ```bash
  npm install && npm run build
  ```
- **Start Command**: 
  ```bash
  npm start
  ```
- **Plan**: **Free**

### 1.3 Environment Variables

Render will automatically set `PORT=10000`. No additional environment variables needed.

### 1.4 Deploy

1. Click **"Create Web Service"**
2. Wait 5-10 minutes for deployment to complete
3. Once deployed, copy your API URL (e.g., `https://prompt-engineer-api.onrender.com`)

### 1.5 Test Backend

Test your backend by visiting:
```
https://your-app-name.onrender.com/api/templates/chatgpt
```

You should see a JSON response with templates.

---

## 🌐 Step 2: Deploy Frontend to Vercel

### 2.1 Import Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository: `Yasir230/Prompt-Engineer-Tool`

### 2.2 Configure Project

- **Framework Preset**: `Vite`
- **Root Directory**: `PromptEngineer` (if applicable)
- **Build Command**: `npm run build`
- **Output Directory**: `dist/public`
- **Install Command**: `npm install`

### 2.3 Environment Variables

⚠️ **CRITICAL STEP** ⚠️

Add the following environment variable:

| Name | Value |
|------|-------|
| `VITE_API_URL` | `https://your-render-app.onrender.com` |

**Important**: Replace `your-render-app.onrender.com` with your actual Render URL from Step 1.4

### 2.4 Deploy

1. Click **"Deploy"**
2. Wait 2-5 minutes for deployment to complete
3. Your app will be live at `https://your-project.vercel.app`

---

## 🔐 Step 3: Update CORS Configuration

After deploying to Vercel, you need to update the CORS settings in your backend:

### 3.1 Update server/index.ts

1. Open `server/index.ts` in your repository
2. Find the CORS configuration section (around line 17)
3. Add your Vercel URL to the `allowedOrigins` array:

```typescript
const allowedOrigins = [
  'http://localhost:5000',
  'http://localhost:5173',
  'https://your-project.vercel.app',  // ← Add your Vercel URL here
];
```

### 3.2 Commit and Push

```bash
git add server/index.ts
git commit -m "Add Vercel URL to CORS allowedOrigins"
git push origin main
```

### 3.3 Redeploy

Render will automatically redeploy when you push to GitHub.

---

## ✅ Step 4: Test Your Deployment

1. Visit your Vercel URL: `https://your-project.vercel.app`
2. Try generating an XML prompt
3. Check that the app successfully communicates with your Render backend

### Common Issues

**Issue**: "Failed to fetch" or CORS errors
- **Solution**: Make sure you added your Vercel URL to the CORS allowedOrigins and redeployed

**Issue**: Backend sleeps after 15 minutes
- **Solution**: This is normal on Render's free tier. The backend will wake up (takes ~30 seconds) when you make a request

**Issue**: Frontend shows old version
- **Solution**: Clear your browser cache or do a hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

---

## 🔄 Future Deployments

### Updating Backend (Render)

Render automatically deploys when you push to your GitHub repository's main branch.

```bash
git add .
git commit -m "Update backend"
git push origin main
```

### Updating Frontend (Vercel)

Vercel automatically deploys when you push to your GitHub repository's main branch.

```bash
git add .
git commit -m "Update frontend"
git push origin main
```

Both services will automatically rebuild and deploy your changes!

---

## 💰 Cost

- **Render Free Tier**: 750 hours/month (one service running 24/7)
- **Vercel Free Tier**: Unlimited deployments, 100GB bandwidth/month
- **Total Cost**: **$0/month** ✨

---

## 🎉 Your App is Live!

- **Frontend**: `https://your-project.vercel.app`
- **Backend API**: `https://your-render-app.onrender.com`

Congratulations! Your XML Prompt Generator is now live and accessible to everyone! 🚀

---

## 📝 Notes

- Render's free tier may sleep after 15 minutes of inactivity. First request after sleep takes ~30 seconds.
- Both services offer free SSL certificates automatically.
- You can add custom domains to both services (may require paid plans for some features).

---

## 🆘 Need Help?

If you encounter any issues:

1. Check the deployment logs on Render and Vercel
2. Verify environment variables are set correctly
3. Ensure CORS origins include your Vercel URL
4. Open an issue on GitHub if problems persist
