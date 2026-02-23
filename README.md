# Dashboard Template - Przemysłowy Dashboard dla Mitsubishi FX5U

Minimalistyczny dashboard przemysłowy z ciemnym motywem i zielonymi akcentami, zaprojektowany do współpracy z PLC Mitsubishi FX5U.

## 🎨 Funkcje

- ✅ **Responsywny design** - działa na desktopach, tabletach i smartfonach
- ✅ **Menu hamburger** - intuicyjna nawigacja na urządzeniach mobilnych
- ✅ **Wykresy czasu rzeczywistego** - Chart.js z automatyczną aktualizacją
- ✅ **Wizualizacja procesu** - interaktywny schemat z React + Konva
- ✅ **Zarządzanie alarmami** - powiadomienia i historia alarmów
- ✅ **Status urządzeń** - monitoring zaworów, pomp, silników
- ✅ **Ciemny motyw** - minimalistyczny design z zielonymi akcentami

## 📁 Struktura projektu

```
dashboard/
├── index.html          # Główny dashboard z wykresami
├── visualization.html  # Wizualizacja procesu (React + Konva)
├── devices.html        # Status wszystkich urządzeń
├── alarms.html         # Zarządzanie alarmami
├── styles.css          # Globalne style
├── script.js           # Logika aplikacji
└── package.json        # Zależności (opcjonalne)
```

## 🚀 Jak uruchomić

### Opcja 1: Bezpośrednio (bez instalacji)

Po prostu otwórz `index.html` w przeglądarce. Wszystkie biblioteki są załadowane przez CDN.

```bash
# Linux/Mac
open index.html

# Lub użyj prostego serwera HTTP
python3 -m http.server 8000
# Następnie otwórz http://localhost:8000
```

### Opcja 2: Z npm (dla rozwoju)

```bash
npm install
npm run dev
```

## 📱 Strony i funkcje

### 1. Dashboard (index.html)
- Kontrolki START/STOP/RESET
- Alert alarmów z przekierowaniem
- 4 wykresy w czasie rzeczywistym:
  - Temperatura wody wejściowej
  - Temperatura wody wyjściowej
  - Ciśnienie systemu
  - Przepływ

### 2. Wizualizacja (visualization.html)
- Interaktywny schemat systemu chłodzenia
- Animowane przepływy wody
- Rotujące pompy
- Zawory z wizualizacją stanu
- Zbiorniki z poziomem i temperaturą
- Aktualizacja w czasie rzeczywistym

### 3. Urządzenia (devices.html)
- 10 kart urządzeń z statusem
- Wskaźniki kolorowe (zielony/czerwony/pomarańczowy)
- Zawory wody (3x)
- Pompy (2x)
- Silniki (2x)
- Czujniki

### 4. Alarmy (alarms.html)
- Statystyki alarmów (krytyczne/ostrzeżenia/info)
- Lista aktywnych alarmów z czasem
- Możliwość potwierdzania i usuwania
- Przycisk czyszczenia wszystkich

## 🎨 Kolory i motyw

```css
--bg-dark: #0a0a0a           /* Główne tło */
--bg-card: #151515           /* Tło kart */
--accent-green: #00ff88      /* Akcent zielony */
--text-primary: #e0e0e0      /* Tekst główny */
--red-alert: #ff3838         /* Alarmy */
--yellow-warning: #ffaa00    /* Ostrzeżenia */
```

## 🔧 Integracja z PLC Mitsubishi FX5U

Dashboard jest przygotowany do integracji z PLC. Funkcje gotowe do podpięcia:

```javascript
// W script.js znajdziesz:
function startMachine() {
    // Tu dodaj komunikację z PLC
    // np. WebSocket, MQTT, MC Protocol
}

function simulatePLCData() {
    // Tu implementuj odczyt danych z PLC
}
```

### Sugerowane protokoły komunikacji:

1. **MC Protocol** (SLMP) - natywny protokół Mitsubishi
2. **Modbus TCP** - jeśli PLC go obsługuje
3. **OPC UA** - przez gateway
4. **MQTT** - przez edge device
5. **WebSocket** - custom backend

## 📚 Użyte technologie

- **HTML5 / CSS3** - struktura i style
- **JavaScript (ES6+)** - logika aplikacji
- **React 18** - wizualizacja (przez CDN)
- **Konva.js + react-konva** - canvas rendering
- **Chart.js** - wykresy
- **GitHub CLI** - deployment

## 🌐 Responsywność

Dashboard automatycznie dostosowuje się do rozmiaru ekranu:

- **Desktop** (>768px): Pełne menu boczne + wszystkie funkcje
- **Tablet** (≤768px): Menu hamburger + 2 kolumny urządzeń
- **Mobile** (≤480px): Menu hamburger + 1 kolumna urządzeń

## 📝 TODO / Roadmap

- [ ] Implementacja komunikacji z PLC (MC Protocol)
- [ ] Historia alarmów (zapis do bazy)
- [ ] Eksport danych do CSV/PDF
- [ ] Logowanie użytkowników
- [ ] Wielojęzyczność (i18n)
- [ ] Dodatkowe wizualizacje procesów
- [ ] Tryb ciemny/jasny (toggle)
- [ ] PWA (Progressive Web App)

## 💡 Rozwój

Aby dodać nowe urządzenie do wizualizacji:

1. Edytuj `visualization.html`
2. Dodaj nowy stan w `systemState`
3. Użyj gotowych komponentów: `Valve`, `Pump`, `Tank`, `Pipe`
4. Zaktualizuj legendę

## 📄 Licencja

MIT License - możesz swobodnie używać i modyfikować ten kod.

## 👤 Autor

Dashboard template dla przemysłu

## 🐛 Znane problemy

- Wykresy mogą być wolne przy dużej ilości danych (>1000 punktów)
- Menu mobilne może nie działać na starszych przeglądarkach (brak ES6)

## 🤝 Contributing

Pull requesty są mile widziane! Dla większych zmian, proszę najpierw otwórz issue.

---

**Made with ❤️ for Industry 4.0**
