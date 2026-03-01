# 🚀 Portfolio 50 — 50 Уникальных Веб-Приложений

Масштабное портфолио из **50 полнофункциональных веб-приложений**, демонстрирующих экспертизу в современной fullstack-разработке.

## 📋 О Проекте

Каждое из 50 приложений представляет собой готовый стартап или корпоративный сервис в различных нишах:
- **FinTech** — персональные финансы, крипто-портфолио
- **MedTech** — телемедицина, здоровье
- **EdTech** — онлайн-обучение, геймификация
- **AI/ML** — анализ данных, рекомендации
- **E-commerce** — маркетплейсы, магазины
- **Logistics** — трекинг, supply chain
- **LegalTech** — анализ контрактов
- **PropTech** — недвижимость, 3D-туры
- **HR Tech** — рекрутинг, онбординг
- **CleanTech** — экология, устойчивость
- **GameDev** — ассеты, маркетплейсы
- **IoT** — умный дом, датчики

## 🏗️ Архитектура

```
portfolio-50/
├── apps/                    # 50 индивидуальных приложений
│   ├── 01-finpulse/        # FinTech — AI Financial Advisor
│   ├── 02-mediflow/        # MedTech — Telemedicine Platform
│   ├── 03-eduverse/        # EdTech — Gamified Learning
│   ├── 04-cryptonest/      # Crypto — Portfolio & AI Signals
│   ├── 05-logichain/       # Logistics — Supply Chain
│   ├── 06-legalmind/       # LegalTech — Contract AI
│   ├── 07-fitnexus/        # HealthTech — AI Personal Trainer
│   ├── 08-propvault/       # PropTech — Real Estate 3D
│   ├── 09-talentsync/      # HR Tech — AI Recruitment
│   ├── 10-foodprint/       # FoodTech — Sustainability
│   ├── 11-eventhorizon/    # EventTech — Conference Platform
│   ├── 12-artisanmarket/   # E-commerce — Handmade Goods
│   ├── 13-petpulse/        # PetTech — Health Monitoring
│   ├── 14-greengrid/       # CleanTech — Energy Management
│   ├── 15-soundscape/      # MusicTech — Collaborative Studio
│   ├── 16-travelweave/     # TravelTech — Itinerary Planner
│   ├── 17-insuretech/      # InsurTech — Policy Management
│   ├── 18-agrisense/       # AgriTech — Farm Management
│   ├── 19-charitychain/    # NonProfit — Donation Platform
│   ├── 20-gameforge/       # GameDev — Asset Marketplace
│   └── ... (21-50)
├── packages/               # Общие пакеты
├── shared/
│   ├── ui/                 # Shared UI Components
│   │   ├── Button, Card, Input, Badge
│   │   ├── Modal, Navbar, Sidebar
│   │   ├── Table, Chart, LoadingSpinner
│   │   └── Alert, Dropdown, Tabs, Tooltip
│   └── types/              # Shared TypeScript Types
├── package.json            # Root package (pnpm workspace)
├── turbo.json              # Turborepo config
└── pnpm-workspace.yaml     # Workspace definition
```

## 🛠️ Технологический Стек

### Frontend
- **Next.js 14** — React фреймворк с App Router
- **TypeScript** — типизация
- **Tailwind CSS** — стилизация
- **React Server Components** — оптимизация
- **Three.js / React Three Fiber** — 3D графика

### Shared UI Library
- 15+ переиспользуемых компонентов
- Полная типизация
- Tailwind CSS совместимость

### Backend (интеграции)
- **API Integrations**: Plaid, Stripe, OpenAI, Google Maps, Twilio
- **Authentication**: NextAuth.js, OAuth providers
- **Database**: Prisma ORM, PostgreSQL, Supabase
- **Real-time**: Socket.io, WebSockets

### DevOps
- **Turborepo** — монорепозиторий build system
- **pnpm workspaces** — пакетный менеджер
- **ESLint + Prettier** — код квалити

## 📦 Установка и Запуск

### Требования
- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Установка зависимостей
```bash
cd portfolio-50
pnpm install
```

### Запуск всех приложений
```bash
pnpm dev
```

### Запуск конкретного приложения
```bash
# FinPulse (порт 3001)
pnpm --filter 01-finpulse dev

# MediFlow (порт 3002)
pnpm --filter 02-mediflow dev

# EduVerse (порт 3003)
pnpm --filter 03-eduverse dev
```

### Сборка
```bash
pnpm build
```

## 📊 Список Приложений

| # | Название | Ниша | Порт | Особенности |
|---|----------|------|------|-------------|
| 01 | **FinPulse** | FinTech | 3001 | AI-советник, Plaid, Chart.js |
| 02 | **MediFlow** | MedTech | 3002 | Телемедицина, WebRTC, AI-триаж |
| 03 | **EduVerse** | EdTech | 3003 | Геймификация, 3D, VR-классы |
| 04 | **CryptoNest** | Crypto | 3004 | Портфолио, AI-сигналы, Web3 |
| 05 | **LogiChain** | Logistics | 3005 | Трекинг, Google Maps, Blockchain |
| 06 | **LegalMind** | LegalTech | 3006 | AI-контракты, GPT-4, e-signature |
| 07 | **FitNexus** | HealthTech | 3007 | AI-тренер, Computer Vision |
| 08 | **PropVault** | PropTech | 3008 | 3D-туры, AR-мебель |
| 09 | **TalentSync** | HR Tech | 3009 | AI-рекрутинг, bias-free |
| 10 | **FoodPrint** | FoodTech | 3010 | Carbon tracker, barcode scan |
| 11 | **EventHorizon** | EventTech | 3011 | Нетворкинг, live-опросы |
| 12 | **ArtisanMarket** | E-commerce | 3012 | Handmade, NFT-сертификаты |
| 13 | **PetPulse** | PetTech | 3013 | Health tracker, AI-диагност |
| 14 | **GreenGrid** | CleanTech | 3014 | Energy monitoring, IoT |
| 15 | **SoundScape** | MusicTech | 3015 | Collab studio, AI-mastering |
| 16 | **TravelWeave** | TravelTech | 3016 | AI-планировщик, dynamic routing |
| 17 | **InsureTech Pro** | InsurTech | 3017 | AI-claims, fraud detection |
| 18 | **AgriSense** | AgriTech | 3018 | Satellite analytics, IoT |
| 19 | **CharityChain** | NonProfit | 3019 | Blockchain transparency |
| 20 | **GameForge** | GameDev | 3020 | 3D assets, co-editing |
| 21 | **SecureVault** | CyberSecurity | 3021 | Password manager, WebAuthn |
| 22 | **HomeHarmony** | IoT | 3022 | Smart home, AI-сценарии |
| 23 | **BookNest** | Publishing | 3023 | Self-publishing, AI-editor |
| 24 | **CarConnect** | AutoTech | 3024 | VIN history, AR test-drive |
| 25 | **MindSpace** | MentalHealth | 3025 | Mood AI, therapy sessions |
| 26 | **StyleSync** | FashionTech | 3026 | AI-стилист, виртуальная примерка |
| 27 | **VoteSecure** | GovTech | 3027 | E-voting, zero-knowledge |
| 28 | **SpaceDesk** | SpaceTech | 3028 | Satellite tracking, NASA API |
| 29 | **WaterWise** | CleanTech | 3029 | Water quality, leak AI |
| 30 | **WasteNot** | Sustainability | 3030 | AR-sorting, recycling |
| 31 | **BuildFlow** | ConTech | 3031 | BIM, drone progress AI |
| 32 | **OceanGuard** | OceanTech | 3032 | Marine tracking, plastic tracker |
| 33 | **NeuroLink** | NeuroTech | 3033 | EEG, brain-computer interface |
| 34 | **RoboTask** | Robotics | 3034 | Visual programming, ROS |
| 35 | **QuantumLab** | QuantumTech | 3035 | Quantum simulator, IBM Q |
| 36 | **BioHack** | BioTech | 3036 | Genomics, AI-genetic advisor |
| 37 | **NanoTrack** | NanoTech | 3037 | Molecule builder, 3D |
| 38 | **AirPure** | Environmental | 3038 | Air quality, route optimizer |
| 39 | **WildlifeWatch** | Conservation | 3039 | Animal tracking, poacher AI |
| 40 | **ForestAI** | ClimateTech | 3040 | Reforestation, growth predictor |
| 41 | **InfluencerHub** | Marketing | 3041 | Creator platform, ROI predictor |
| 42 | **PodcastPro** | MediaTech | 3042 | Audio editor, AI-noise reduction |
| 43 | **StreamForge** | Streaming | 3043 | Interactive, viewer controls |
| 44 | **NewsPulse** | Media | 3044 | AI aggregator, bias detector |
| 45 | **RecipeAI** | FoodTech | 3045 | Pantry scanner, recipe generator |
| 46 | **SleepWell** | HealthTech | 3046 | Sleep tracker, stage AI |
| 47 | **DatingNexus** | Dating | 3047 | Deep compatibility AI |
| 48 | **ParentLink** | FamilyTech | 3048 | Parent control, screen time AI |
| 49 | **SeniorCare** | AgeTech | 3049 | Elderly care, fall detector |
| 50 | **CodeCraft** | DevTools | 3050 | Collaborative IDE, AI-pair |

## 🎨 UI/UX Концепты

Каждое приложение использует уникальный дизайн-подход:
- **Bento Grid** — FinPulse, Dashboard apps
- **Apple Minimal** — MediFlow, Health apps
- **Cyberpunk** — CryptoNest, Gaming apps
- **Swiss Design** — LegalMind, Corporate apps
- **Gamified 3D** — EduVerse, Learning apps
- **Neumorphism** — FitNexus, Fitness apps
- **Immersive** — PropVault, Real Estate

## 🔐 Безопасность

- Zero-knowledge архитектура где применимо
- OAuth 2.0 / OIDC аутентификация
- HTTPS только
- Environment variables для sensitive data
- Rate limiting и CORS protection

## 📈 Производительность

- Next.js Image Optimization
- Server Components для data fetching
- Lazy loading компонентов
- Code splitting по маршрутам
- Edge Caching где возможно

## 🤝 Контрибьюция

Этот проект создан для демонстрации навыков. Форк приветствуется!

## 📄 Лицензия

MIT License — свободное использование для обучения и портфолио.

## 📬 Контакты

**Портфолио разработчика** — демонстрирует fullstack экспертизу уровня Senior.

---

*Создано с ❤️ для демонстрации возможностей современной веб-разработки*
