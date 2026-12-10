**# MedCore HMS – Hospital Management System**



**A modern hospital management system built with Next.js, TypeScript, Tailwind CSS, and Django REST Framework.**



**## Project Overview**



**MedCore HMS is designed to simplify hospital operations through a centralized dashboard for managing healthcare workflows.**



**## Features**



**- Modern dashboard and navigation**

**- User login and registration**

**- Profile management**

**- Patient management**

**- Doctor management**

**- Appointment management**

**- Department management**

**- Medical records**

**- Prescriptions**

**- Laboratory management**

**- Pharmacy management**

**- Billing and analytics**



**\*Note: Features that are not yet connected to the backend or fully implemented are still under development.\***



**## Technology Stack**



**\*\*Frontend\*\***

**- Next.js**

**- React**

**- TypeScript**

**- Tailwind CSS**

**- Zustand**

**- Lucide React**



**\*\*Backend\*\***

**- Python**

**- Django**

**- Django REST Framework**

**- JWT Authentication**



**\*\*Database\*\***

**- SQLite (development)**



**## Project Structure**



**```text**

**medcore-hms/**

**├── backend/**

**│   ├── accounts/**

**│   ├── config/**

**│   └── manage.py**

**├── frontend/**

**│   ├── public/**

**│   ├── src/**

**│   │   ├── app/**

**│   │   ├── components/**

**│   │   ├── hooks/**

**│   │   ├── services/**

**│   │   ├── store/**

**│   │   └── types/**

**│   └── package.json**

**├── .gitignore**

**└── README.md**

**```**



**## Getting Started**



**### Frontend**



**```bash**

**cd frontend**

**npm install**

**npm run dev**

**```**



**Open http://localhost:3000.**



**### Backend**



**```bash**

**cd backend**

**python -m venv venv**

**venv\\Scripts\\activate**

**pip install -r requirements.txt**

**python manage.py migrate**

**python manage.py runserver**

**```**



**## Environment Variables**



**Create `frontend/.env.local`:**



**```env**

**NEXT\_PUBLIC\_API\_URL=http://127.0.0.1:8000/api**

**```**



**## Developer**



**\*\*Aman Kumar\*\***



**- GitHub: https://github.com/Amank002**

**- LinkedIn: https://www.linkedin.com/in/aman-kumar-7b37b7340**



**## License**



**This project is currently available for educational and portfolio purposes.**

