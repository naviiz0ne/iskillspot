@echo off
echo Starting iSkillspot LMS Development Servers...
echo.
echo Make sure MongoDB is running on localhost:27017
echo.
start "iSkillspot Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
start "iSkillspot Frontend" cmd /k "cd frontend && npm start"
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
pause


