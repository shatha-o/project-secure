# Secure Web Application – Project Secure

## Description
A secure web application developed as part of the Secure Software Development course at MEU.
This app demonstrates secure coding practices including authentication, input validation, 
encryption, role-based access control, and threat modeling.

---

## Tech Stack
- Frontend: HTML/CSS/JS
- Backend: Node.js with Express
- Database: MongoDB Atlas
- Authentication: JWT + bcrypt
- Deployment: GitHub

---

## Features
- User Registration/Login
- Role-based access: Admin/User
- Session management
- Password hashing using bcrypt
- Encryption of sensitive data using AES
- Input validation and sanitization
- STRIDE & DREAD security modeling
- Code scanning using npm audit + Snyk

---

## Security Implementations
- Input Validation: validator.js
- Password Hashing: bcrypt (salt rounds: 12)
- Encryption: AES for sensitive fields (email)
- Session Management: JWT with expiry (1h)
- Headers: Helmet for CSP, XSS protection
- CORS policy configured
- Role-based Authorization (Admin/User)

---

## Threat Modeling
See `docs/STRIDE_Threat_Model.md`
See `docs/DREAD_Risk_Assessment.md`

---

## Code Scanning Tools Used
- [x] npm audit – found 0 vulnerabilities
- [x] Snyk

---

## Deployment
Instructions:
```bash
git clone https://github.com/username/project-secure.git
cd project-secure
npm install
npm start
```

## Folder Structure
```
/src
/docs/     --> STRIDE, DREAD
/scans/    --> Scanning reports
README.md
.env (not committed)
```