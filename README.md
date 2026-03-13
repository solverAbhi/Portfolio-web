# 🚀 Abhishek Saraswat - Portfolio Website

> A modern, full-stack portfolio website built with React, FastAPI, and MongoDB

[![React](https://img.shields.io/badge/React-19.0-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-green.svg)](https://fastapi.tiangolo.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-3.3-brightgreen.svg)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)](https://tailwindcss.com/)

## ✨ Features

- 🎨 **Modern UI/UX** - Dark theme with royal blue accents
- 📱 **Fully Responsive** - Works on all devices
- 🚀 **Fast Performance** - Optimized React components
- 💼 **12 Projects** - Showcase of real-world applications
- 🏆 **5 Certifications** - Professional achievements
- ⭐ **8 Achievements** - Awards and recognition
- 📧 **Contact Form** - Working backend with rate limiting
- 🔒 **Secure API** - FastAPI with validation

## 🛠️ Tech Stack

### Frontend
- **React** 19.0 - UI library
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Axios** - HTTP client
- **React Router** - Navigation

### Backend
- **FastAPI** - Python web framework
- **MongoDB** - Database
- **Pydantic** - Data validation
- **Motor** - Async MongoDB driver

## 📦 Project Structure

```
portfolio-web/
├── frontend/           # React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── data/          # Portfolio data
│   │   ├── api/           # API services
│   │   └── hooks/         # Custom hooks
│   ├── public/
│   └── package.json
│
├── backend/            # FastAPI server
│   ├── models/            # Data models
│   ├── routes/            # API endpoints
│   ├── server.py          # Main application
│   └── requirements.txt
│
└── Documentation files
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.9+
- MongoDB (or MongoDB Atlas account)

### Installation

#### 1. Clone the repository
```bash
git clone https://github.com/solverAbhi/Portfolio-web.git
cd Portfolio-web
```

#### 2. Frontend Setup
```bash
cd frontend
yarn install
# or npm install

# Create .env file
echo "REACT_APP_BACKEND_URL=http://localhost:8001" > .env

# Start development server
yarn start
```

#### 3. Backend Setup
```bash
cd backend
pip install -r requirements.txt

# Create .env file
cat > .env << EOF
MONGO_URL=mongodb://localhost:27017
DB_NAME=portfolio_db
CORS_ORIGINS=*
EOF

# Start server
uvicorn server:app --reload --port 8001
```

Visit `http://localhost:3000` to see your portfolio!

## 🌐 Deployment

### Free Deployment Options

#### Option 1: Vercel + Render (Recommended)
**Cost: $0/month**

**Frontend (Vercel):**
1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Set environment variable: `REACT_APP_BACKEND_URL`
4. Deploy!

**Backend (Render):**
1. Create Web Service on [Render](https://render.com)
2. Connect GitHub repo
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `uvicorn server:app --host 0.0.0.0 --port $PORT`
5. Add environment variables

**Database:**
- [MongoDB Atlas](https://mongodb.com/atlas) - 512MB free

#### Option 2: Railway
**Cost: $5 free credit/month**
- Deploy entire stack on [Railway](https://railway.app)
- One-click deployment
- Built-in MongoDB

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

## 📚 API Documentation

### Endpoints

#### Contact Form
```http
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "Hello..."
}
```

#### Projects
```http
GET /api/projects
GET /api/projects/{id}
```

#### Achievements
```http
GET /api/achievements
GET /api/achievements/{id}
```

Full API docs at: `http://localhost:8001/docs`

## 🎨 Customization

### Update Portfolio Data
Edit `/frontend/src/data/mock.js` to customize:
- Personal information
- Projects
- Skills
- Experience
- Certifications
- Achievements

### Change Theme Colors
Edit `/frontend/src/index.css` to modify color scheme.

## 🧪 Testing

### Frontend
```bash
cd frontend
yarn test
```

### Backend
```bash
cd backend
pytest
```

## 📊 Features Breakdown

### Portfolio Sections
- ✅ Hero section with CTA
- ✅ About with statistics
- ✅ Work experience timeline
- ✅ Projects with filtering
- ✅ Technical skills
- ✅ Achievements & certifications
- ✅ Contact form

### Backend Features
- ✅ Contact form API with validation
- ✅ Rate limiting (3 requests/hour)
- ✅ MongoDB integration
- ✅ CORS configuration
- ✅ Error handling

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

MIT License - feel free to use this for your own portfolio

## 👤 Author

**Abhishek Saraswat**
- 💼 Software Developer at miniOrange
- 🏆 900+ LeetCode problems solved
- 🎓 B.Tech in Computer Science & Engineering
- 📧 saraswatabhi0007@gmail.com
- 🔗 [LinkedIn](https://www.linkedin.com/in/abhisheksaraswatt/)
- 💻 [GitHub](https://github.com/solverAbhi)

## 🙏 Acknowledgments

- Built with ❤️ using React and FastAPI
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)

---

⭐ **Star this repo if you find it helpful!**

📖 **Check out the detailed [Deployment Guide](./DEPLOYMENT_GUIDE.md)**
