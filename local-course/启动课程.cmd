@echo off
cd /d "%~dp0"
set "PORT=8790"
set "QM_HOST=127.0.0.1"
set "COURSE_NODE=C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1215-218-0_26.1215.218.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe"
if not exist "%COURSE_NODE%" set "COURSE_NODE=node"
start "" "http://127.0.0.1:8790/"
"%COURSE_NODE%" course-server.mjs
pause
