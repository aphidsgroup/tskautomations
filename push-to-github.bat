@echo off
echo ========================================
echo TSK Automations - GitHub Push Script
echo ========================================
echo.

cd "c:\Users\Kawinfinite PC 32\Downloads\tskautomations (2)\tskautomations"

echo Current directory: %CD%
echo.
echo This script will push your code to GitHub.
echo You will be prompted for your GitHub credentials.
echo.
echo IMPORTANT: When asked for password, use your Personal Access Token
echo (NOT your GitHub password)
echo.
echo To create a token: GitHub.com -^> Settings -^> Developer settings -^> Personal access tokens
echo.
pause

echo.
echo Verifying git remote...
git remote -v
echo.

echo Attempting to push to GitHub...
echo.
git push -u origin main

echo.
if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo SUCCESS! Code pushed to GitHub!
    echo ========================================
    echo.
    echo Next steps:
    echo 1. Go to https://vercel.com
    echo 2. Import your GitHub repository
    echo 3. Deploy!
    echo.
) else (
    echo ========================================
    echo Push failed. Please check:
    echo 1. Your GitHub credentials
    echo 2. You have access to aphidsgroup/tskautomations
    echo 3. You're using a Personal Access Token (not password)
    echo ========================================
)

pause
