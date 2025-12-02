# emmanuel-lendsqr-fe-test

A frontend assessment project demonstrating clean architecture, reusable components, state management, API integration, and a modern UI implementation using **React**, **TypeScript**, **SCSS**, **TanStack Query**, **Axios**, **React Router v7**, and **Vite**.

---

## 🚀 Features

- Users List (with pagination)
- User Details Page
- Nested Tabs
- React Query caching & synchronization
- Custom SCSS utility system (Tailwind-like)
- Clean folder structure (clean-architecture inspired)
- Mock API (Postman)
- Responsive UI

---

## 🛠️ Tech Stack

- **React (Vite)**
- **TypeScript**
- **SCSS**
- **Axios**
- **Redux Toolkit**
- **TanStack React Query**
- **React Router v7**

---

## 📦 Installation

```bash
npm install

## 🔧 Environment Variables

Create a `.env` file in the project root:


Replace `your_mock_api_url_here` with the Postman mock server base URL.

---

## 📡 API Setup

This project uses a **Postman Mock API** for all data fetching.

Endpoints covered:

- **Users list**
- **User details**

All API requests automatically use:


---

## 🚀 Deployment

- **Hosting Platform:** Netlify  
- **GitHub Username:** Biglad22  
- **Repository Name:** Biglad22-emmanuel-aberuagba-lendsqr  

---


## 📁 Project Structure

src/
├── components/ # Reusable shared components
├── pages/ # App screens
├── hooks/ # Custom hooks
├── layouts/ # Layout wrappers
├── services/ # API request handlers (axios)
├── store/ # Redux Toolkit store + slices
├── utils/ # Helpers and constants
├── styles/ # Global SCSS + utility system


---


---

## 🎨 Design Reference

Assessment Figma file:  
https://www.figma.com/design/ZKILoCoIoy1IESdBpq3GNC/Lendsqr-Frontend-Engineering-Assessment?node-id=5530-2342

---

## 📘 Notes & Considerations

- SCSS was the required styling technology, so Tailwind was not included.
- A custom **SCSS utility system** (similar to Tailwind) was implemented for rapid UI development.
- Some HTTP error cases couldn't be fully tested due to Postman mock limitations.
- UI component libraries (like shadcn/ui) were intentionally not used.
- Several components were hand-built:
  - Tabs  
  - Table  
  - Profile header  
  - Badges  
  - Star rating / tier  
  - Layout primitives  

---

## 🧪 Implemented Requirements

- Dashboard screen  
- Users list with pagination  
- React Query caching (keepPreviousData)  
- User details page  
- Nested sub-tabs  
- Reusable component patterns  
- Tier star rating  
- Redux Toolkit global state  

---

## 🙌 Author

**Emmanuel Aberuagba**  
GitHub: https://github.com/Biglad22
