# Portfolio Backend Integration Contracts

## Overview
This document outlines the API contracts, data models, and integration plan for Abhishek Saraswat's portfolio website.

## Current State (Frontend with Mock Data)
- ✅ All components created with mock data in `/app/frontend/src/data/mock.js`
- ✅ Contact form UI functional with client-side validation
- ✅ Projects displayed from mock data
- ✅ Skills, experience, achievements shown statically

## Backend Implementation Plan

### Phase 1: Database Models

#### 1. Contact Message Model
```python
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    is_read: bool = False
    ip_address: Optional[str] = None
```

#### 2. Project Model
```python
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    technologies: List[str]
    image: str
    github: str
    live: Optional[str] = None
    featured: bool = False
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
```

#### 3. Achievement/Certification Model
```python
class Achievement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    issuer: Optional[str] = None
    date: Optional[str] = None
    category: str  # "certification" | "achievement" | "award"
    credential_url: Optional[str] = None
    order: int = 0
```

### Phase 2: API Endpoints

#### Contact Endpoints
- `POST /api/contact` - Submit contact form
  - Input: { name, email, subject, message }
  - Output: { success: true, message: "Message sent successfully" }
  - Validation: Email format, required fields
  - Rate limiting: 3 submissions per IP per hour

- `GET /api/contact` - Get all contact messages (for admin)
  - Output: List of contact messages
  
- `PATCH /api/contact/{id}/read` - Mark message as read

#### Projects Endpoints
- `GET /api/projects` - Get all projects
  - Query params: featured, technology, limit, skip
  - Output: List of projects

- `POST /api/projects` - Create new project (optional for now)
  
- `GET /api/projects/{id}` - Get single project details

#### Achievements Endpoints
- `GET /api/achievements` - Get all achievements/certifications
  - Query params: category (certification|achievement|award)
  - Output: List of achievements

### Phase 3: Frontend Integration

#### Files to Update:
1. `/app/frontend/src/components/Contact.jsx`
   - Replace mock toast with actual API call to `POST /api/contact`
   - Add proper error handling
   - Show success/error messages

2. `/app/frontend/src/data/mock.js`
   - Keep as fallback data
   - Create separate `/app/frontend/src/api/` directory for API calls

3. Create `/app/frontend/src/api/api.js`:
```javascript
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const contactAPI = {
  submit: (data) => axios.post(`${API}/contact`, data)
};

export const projectsAPI = {
  getAll: (params) => axios.get(`${API}/projects`, { params })
};

export const achievementsAPI = {
  getAll: (params) => axios.get(`${API}/achievements`, { params })
};
```

### Phase 4: Data Migration

#### Projects to Add (from GitHub):
1. Frappie Chat Application (Frontend + Backend) - Python, C++, Real-time chat
2. Algo VPN Server - VPN configuration, Jinja templates
3. Paytm Clone - Payment platform clone
4. Book Management System - JavaScript
5. Video Player - JavaScript
6. Sign Form - TypeScript
7. Score Keeper Game - JavaScript
8. Color Game - Game development

#### Achievements/Certifications to Add:
1. **Hacktoberfest 2023** - MLH Badge, Open Source Contribution
2. **CodeHeaven 2023** - Ranked 104/5000+, Competitive Programming
3. **UTKRIST Competition** - 2nd Runner-up, College Competition
4. **GitHub Achievements** - Quickdraw, Pair Extraordinaire, YOLO, Pull Shark
5. **900+ LeetCode Problems** - Algorithmic Problem Solving

### Phase 5: Additional Features (Optional)

1. **Blog Section** (if user wants)
   - Model: Blog posts with markdown support
   - API: CRUD operations
   - Frontend: Blog listing and detail pages

2. **Admin Dashboard** (optional)
   - View contact messages
   - Manage projects
   - View analytics

3. **Analytics**
   - Track page views
   - Track contact form submissions
   - Track project clicks

## Implementation Steps

### Step 1: Create Backend Models & Endpoints
- Create `/app/backend/models/` directory
- Implement Contact, Project, Achievement models
- Create API routes in `/app/backend/routes/`
- Add validation and error handling

### Step 2: Test Backend APIs
- Use curl/Postman to test endpoints
- Verify MongoDB storage
- Check error cases

### Step 3: Update Frontend
- Create API service layer
- Update Contact component to use real API
- Optionally fetch projects/achievements from backend
- Add loading states and error handling

### Step 4: Data Seeding
- Create seed script to populate projects
- Add all GitHub projects to database
- Add achievements and certifications

## Data Currently in Mock (mock.js)

### Projects (Currently 6, Need to Add ~8 More):
- WHAPPY ✅
- JOB-ZEE ✅
- Snappy Chat ✅
- Cryptonian ✅
- GPT-4.0 ChatBot ✅
- AIR-Bnb Clone ✅
- Need to add: Frappie Chat, Algo VPN, Paytm Clone, Book Management, etc.

### Achievements (Currently 5):
- LeetCode Champion ✅
- CodeHeaven 2023 ✅
- Hacktoberfest 2023 ✅
- UTKRIST Runner-up ✅
- Team Mentor ✅

## Testing Checklist

### Backend:
- [ ] Contact form submission works
- [ ] Email validation working
- [ ] Messages stored in MongoDB
- [ ] Projects API returns data
- [ ] Achievements API returns data
- [ ] Error handling works
- [ ] Rate limiting on contact form

### Frontend:
- [ ] Contact form submits to backend
- [ ] Success/error toasts show correctly
- [ ] Loading states during API calls
- [ ] Projects load from backend (if implemented)
- [ ] Error fallback to mock data
- [ ] Form validation works

## Notes
- Keep mock.js as fallback data in case API fails
- Add proper error boundaries
- Implement rate limiting to prevent spam
- Consider adding email notifications for contact form
- CORS already configured in backend
