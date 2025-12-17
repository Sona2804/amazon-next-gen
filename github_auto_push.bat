@echo off
set "GIT_PATH="

:FIND_GIT
echo Searching for Git...
if exist "C:\Program Files\Git\cmd\git.exe" set "GIT_PATH=C:\Program Files\Git\cmd\git.exe" & goto FOUND_GIT
if exist "C:\Program Files\Git\bin\git.exe" set "GIT_PATH=C:\Program Files\Git\bin\git.exe" & goto FOUND_GIT
if exist "C:\Program Files (x86)\Git\cmd\git.exe" set "GIT_PATH=C:\Program Files (x86)\Git\cmd\git.exe" & goto FOUND_GIT
where git >nul 2>nul
if %errorlevel% equ 0 set "GIT_PATH=git" & goto FOUND_GIT

if "%GIT_PATH%"=="" (
    echo [ERROR] Git not found! Please install Git for Windows.
    echo Searching your system...
    dir "C:\Program Files\git.exe" /s /b
    pause
    exit /b
)

:FOUND_GIT
echo Found Git at: "%GIT_PATH%"

echo [1/6] Initializing Git repository...
"%GIT_PATH%" init

echo [2/6] Adding all project files...
"%GIT_PATH%" add .

echo [3/6] Committing files...
"%GIT_PATH%" commit -m "Initial commit: Amazon Next Gen Prototype"

echo [4/6] Renaming branch to 'main'...
"%GIT_PATH%" branch -M main

echo [5/6] Configuration Remote URL...
"%GIT_PATH%" remote remove origin 2>nul
"%GIT_PATH%" remote add origin https://github.com/Sona2804/amazon-next-gen.git

echo [6/6] Pushing to GitHub...
echo (Check your browser or taskbar for a sign-in prompt)
"%GIT_PATH%" push -u origin main

echo ==========================================
echo   Done! Code pushed to https://github.com/Sona2804/amazon-next-gen
echo ==========================================
pause
