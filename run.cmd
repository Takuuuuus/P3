@echo off
echo ===================================================
echo     Demarrage de Scolarite Management System
echo ===================================================

echo [1/2] Lancement du Backend (Spring Boot)...
start "Backend Spring" cmd /k "cd backend && mvnw spring-boot:run"

echo.
echo Patientez quelques secondes pour le build du frontend...
echo.

echo [2/2] Lancement du Frontend (Angular)...
start "Frontend Angular" cmd /k "cd frontend && npm start"

echo.
echo Les serveurs sont en cours de demarrage dans de nouvelles fenetres.
echo.
echo Acceder à l'application:
echo - Frontend: http://localhost:4200
echo - API Base: http://localhost:8080/api
echo.
echo Appuyez sur une touche pour quitter cette fenetre principale...
pause >nul
