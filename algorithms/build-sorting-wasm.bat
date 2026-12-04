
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

REM Compile the C++ sorting algorithm to WebAssembly
em++ "%~dp0sorting.cpp" -std=c++11 -O2 --no-entry ^
  -sMODULARIZE=1 ^
  -sEXPORT_NAME=createSortingModule ^
  -sENVIRONMENT=web ^
  -sALLOW_MEMORY_GROWTH=1 ^
  -sEXPORTED_FUNCTIONS=_sortDonationsForWeb,_malloc,_free ^
  -sEXPORTED_RUNTIME_METHODS=HEAPF64 ^
  -o "%~dp0..\js\sortingModule.js"

if errorlevel 1 (
    echo Build failed!
    exit /b 1
)

echo WebAssembly sorting module built successfully!
