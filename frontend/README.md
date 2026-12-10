# 🏥 MedCore HMS – Hospital Management System

A modern, responsive, and professional **Hospital Management System (HMS)** designed to streamline hospital operations, improve healthcare administration, and manage essential hospital services through a centralized dashboard.

## 🌐 Live Demo

**Vercel Deployment:** [View MedCore HMS](https://medcore-hms-topaz.vercel.app)

**GitHub Repository:** [View Source Code](https://github.com/Amank002/medcore-hms)

---

## 📌 Project Overview

MedCore HMS is a web-based hospital management platform that provides a centralized interface for managing patients, doctors, appointments, departments, medical records, prescriptions, laboratory operations, pharmacy, billing, and analytics.

The platform focuses on a clean user interface, organized navigation, responsive layouts, and efficient hospital workflow management.

## ✨ Features

- **Dashboard:** Centralized overview of hospital activities.
- **Patient Management:** Manage patient information and records.
- **Doctor Management:** Organize doctor profiles and details.
- **Appointment Management:** Manage hospital appointments.
- **Department Management:** Organize hospital departments.
- **Medical Records:** Maintain patient medical information.
- **Prescriptions:** Manage prescription information.
- **Laboratory:** Organize laboratory operations.
- **Pharmacy:** Manage pharmacy-related activities.
- **Billing:** Handle billing information.
- **Analytics:** View hospital operational insights.
- **Authentication:** Login and registration functionality.
- **Profile Management:** Update user profile information.
- **Settings:** Manage application preferences.
- **Responsive Design:** Optimized for desktop, tablet, and mobile screens.

## 🛠️ Technology Stack

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Zustand
- Lucide React

### Backend
- Python
- Django
- Django REST Framework
- JWT Authentication

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Vercel

## 📂 Project Structure

```text
medcore-hms/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── store/
│       ├── types/
│       └── lib/
│
├── backend/
│   ├── accounts/
│   ├── config/
│   └── manage.py
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Amank002/medcore-hms.git
cd medcore-hms
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:3000
```

### 3. Backend Setup

Open another terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers
```

Apply migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Start the Django server:

```bash
python manage.py runserver
```

Backend runs at:

```text
http://127.0.0.1:8000
```

## 🔐 Environment Variables

Create a `.env.local` file inside the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Configure the backend environment variables and production database credentials separately before deployment.

## 🚀 Deployment

The frontend is designed for deployment on Vercel.

1. Import the GitHub repository into Vercel.
2. Set the Root Directory to `frontend`.
3. Configure the required environment variables.
4. Deploy the application.

The Django backend must be deployed separately to a Python-compatible hosting provider and configured with the production API URL.

## 🎯 Project Objective

The objective of MedCore HMS is to develop a modern and user-friendly hospital management platform that simplifies administrative workflows and provides a centralized system for managing essential hospital operations.

## 👨‍💻 Developer

**Aman Kumar**

- GitHub: [Amank002](https://github.com/Amank002)
- LinkedIn: [Aman Kumar](https://www.linkedin.com/in/aman-kumar-7b37b7340/)

---

⭐ If you find this project interesting, consider giving the repository a star.

**MedCore HMS – Simplifying Hospital Management Through Technology.**s
