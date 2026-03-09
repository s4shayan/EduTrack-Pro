# EduTrack Pro: Integrated Student Management System

EduTrack Pro is a comprehensive, cross-platform student management ecosystem designed to streamline administrative tasks and provide accessibility across web and mobile platforms. 

The project features a robust Django backend, a dynamic React-based web interface, and a modern Expo-powered mobile application.

---

## 🚀 Features

- **Cross-Platform Accessibility**: Seamless experience across Web and Mobile.
- **Student Management**: Full CRUD operations for student records (names, admission dates, programs, and addresses).
- **RESTful API**: Scalable backend powered by Django REST Framework.
- **Modern UI/UX**: Clean interfaces built with React and React Native.

---

## 🛠️ Project Structure

The project is divided into three main components:

- **`studApi/`**: The Django-based REST API backend.
- **`reactui/`**: The React.js web application for administrative management.
- **`MobileApp/`**: The Expo/React Native application for mobile access.

---

## 🚦 Getting Started

### 1. Backend (Django API)
1. Navigate to the API directory:
   ```bash
   cd studApi
   ```
2. Set up a virtual environment and install dependencies:
   ```bash
   python -m venv studenv
   # On Windows:
   studenv\Scripts\activate
   pip install django djangorestframework django-cors-headers
   ```
3. Run migrations and start the server:
   ```bash
   cd _studentAPI
   python manage.py migrate
   python manage.py runserver
   ```

### 2. Web Frontend (React)
1. Navigate to the web UI directory:
   ```bash
   cd reactui
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```

### 3. Mobile App (Expo)
1. Navigate to the mobile app directory:
   ```bash
   cd MobileApp
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo server:
   ```bash
   npx expo start
   ```

---

## 📦 Tech Stack

- **Backend**: Python, Django, Django REST Framework, SQLite
- **Web**: JavaScript, React.js, React Router
- **Mobile**: React Native, Expo, Expo Router
- **Styling**: CSS, Material UI (Mobile)

---

## 📄 License

This project is open-source. Feel free to contribute and improve the student management experience.
