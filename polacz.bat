@echo off
cd /d "%~dp0"
for %%F in (data.js baczek-data.js ginekologia-data.js baczek.js ginekologia.js nauka.js) do if not exist "%%F" (
  echo Brakuje pliku: %%F
  pause
  exit /b
)
findstr /c:"Tlen medyczny" data.js >nul || (
  echo data.js to stara wersja. Wklej baze 32 lekow.
  pause
  exit /b
)
copy /b data.js+baczek-data.js+ginekologia-data.js dane.js >nul || goto blad
copy /b baczek.js+ginekologia.js+nauka.js tryby.js >nul || goto blad
if not exist stare mkdir stare
for %%F in (data.js baczek-data.js ginekologia-data.js baczek.js ginekologia.js nauka.js kategorie.js ocena.js) do if exist "%%F" move /y "%%F" stare >nul
echo Gotowe: dane.js i tryby.js
pause
exit /b
:blad
echo Nie udalo sie polaczyc plikow. Nic nie przeniesiono.
pause