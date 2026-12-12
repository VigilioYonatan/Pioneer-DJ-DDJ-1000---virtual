@echo off
cd /d "%~dp0"
python -B midi_windows.py
if errorlevel 1 (
  echo Verifica que loopMIDI Port este abierto. Si el puente ya esta activo, abre http://127.0.0.1:18739/
  pause
)
