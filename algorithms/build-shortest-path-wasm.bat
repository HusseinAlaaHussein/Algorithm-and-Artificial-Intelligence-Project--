@echo off
setlocal

REM Use the installed Emscripten SDK
set "EMSDK_ROOT=C:\emsdk"

if not exist "%EMSDK_ROOT%\emsdk_env.bat" (
    echo Emscripten SDK was not found at "%EMSDK_ROOT%".
    exit /b 1
)

call "%EMSDK_ROOT%\emsdk_env.bat" >nul
if errorlevel 1 exit /b 1

REM Build Dijkstra as a separate WebAssembly module
em++ "%~dp0shortestPath.cpp" -std=c++11 -O2 --no-entry ^
  -sMODULARIZE=1 ^
  -sEXPORT_NAME=createShortestPathModule ^
  -sENVIRONMENT=web ^
  -sALLOW_MEMORY_GROWTH=1 ^
  -sEXPORTED_FUNCTIONS=_findShortestPath,_malloc,_free ^
  -sEXPORTED_RUNTIME_METHODS=HEAP32 ^
  -o "%~dp0..\js\shortestPathModule.js"

if errorlevel 1 (
    echo Shortest path build failed!
    exit /b 1
)

echo Shortest path WebAssembly module built successfully!
