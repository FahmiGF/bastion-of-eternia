@echo off
title Bastion of Eternia - 2D Medieval Bloons TD Strategy
color 0E
chcp 65001 >nul

echo ===============================================================================
echo                🏰 SELAMAT DATANG DI BASTION OF ETERNIA 🏰
echo        Game Tower Defense 2D Medieval Fantasy Strategis ala Bloons TD
echo   [Fitur: 3-Path Upgrades (5-2-0), Layered Enemies, Gacha Portal, Siege Duel PvP]
echo   [Update: 40 Chapters Campaign Saga (8 Acts), 10 Heroes, 6 Tactical Formations]
echo   [Fix: Pure Black Screen Fixed, Multiplayer Realm Hub, Weather Particle VFX]
echo ===============================================================================
echo.

cd /d "%~dp0"
if exist "bastion-of-eternia" (
    cd bastion-of-eternia
)

if not exist "node_modules\" (
    echo [INFO] Menginstal dependensi game untuk pertama kali...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Gagal menginstal paket npm. Pastikan Node.js sudah terinstal.
        pause
        exit /b 1
    )
)

echo [INFO] Memulai Bastion Realtime WebSocket Server di port 3002...
start "Bastion Server" /b node server/server.js

echo [INFO] Memulai server lokal Vite Bastion of Eternia di port 5174...
echo [INFO] Membuka browser di http://localhost:5174 ...
echo.
echo ===============================================================================
echo  PANDUAN KONTROL & FITUR MASTER PLAN:
echo  - Campaign Saga (40 Chapters)   : Klik tombol "CAMPAIGN SAGA" di lobby (Boss trailers & BGM)
echo  - Tactical Formations (6 Stances): Ubah formasi militer di HUD (Phalanx, Marksman, Arcane)
echo  - 10 Pahlawan (Heroes)          : Pilih di Collection, gunakan Signature & Ultimate Skills
echo  - Multiplayer Realm Hub         : Klik kartu "Multiplayer" (1v1 Siege Duel & 2-Player Co-op)
echo  - Tempatkan Tower               : Drag / Klik kartu tower lalu klik di area non-jalur
echo  - Upgrade 3-Jalur (BTD)         : Klik tower di arena, pilih Path 1, 2, atau 3 (Aturan 5-2-0)
echo  - Target Priority               : First, Last, Strong, Close
echo  - Kombo Elemen                  : Electrocute (Wet + Lightning 2.5x) & Shatter (Frost + Fire 2x)
echo  - Wardrobe (Skins Shop)         : Buka kustomisasi Hero & Tower skins serta Crests
echo  - Kontrol Kecepatan             : 1x, 2x, 3x Fast Forward, Pause, Auto-Start Wave
echo ===============================================================================
echo.

start "" "http://localhost:5174"
call npm run dev

pause
