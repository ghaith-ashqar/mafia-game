# Mafia — Online Multiplayer Social Deduction Game

A fully playable, production-ready online Mafia game built with Next.js, Socket.IO, TypeScript, and Tailwind CSS. Supports Arabic (RTL) and English (LTR).

## Features

- **4 roles**: Citizen, Mafia, Doctor, Inspector
- **Real-time multiplayer** via Socket.IO (4–12 players)
- **Complete game loop**: Lobby → Role Reveal → Night → Day Discussion → Voting → Elimination → Win
- **Bilingual**: Full Arabic (RTL) and English (LTR) support
- **No database** — pure in-memory state
- **No auth** — just name + room code
- **Mobile-friendly** responsive design
- **Dark cinematic UI** with glowing effects

## Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS v3 |
| Realtime | Socket.IO v4 |
| Server | Node.js + Express (custom Next.js server) |
| State | In-memory (Map) — no database |

## Local Development

### Prerequisites

- Node.js 18+
- npm 9+

### Setup

```bash
git clone <your-repo>
cd mafia-game
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Open multiple browser tabs to simulate multiple players.

### Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server (hot reload) |
| `npm run build` | Build Next.js app + compile server TypeScript |
| `npm start` | Run production server |
| `npm run lint` | Run ESLint |

## Game Rules

### Roles

| Role | Night Action |
|---|---|
| **Citizen** | No night action — discuss and vote during the day |
| **Mafia** | Choose one player to eliminate each night |
| **Doctor** | Choose one player to save from elimination each night |
| **Inspector** | Choose one player to investigate — learn if they are Mafia (result is private) |

### Role Count by Player Count

| Players | Mafia | Doctor | Inspector | Citizens |
|---|---|---|---|---|
| 4 | 1 | 1 | 1 | 1 |
| 5 | 1 | 1 | 1 | 2 |
| 6 | 2 | 1 | 1 | 2 |
| 7 | 2 | 1 | 1 | 3 |
| 8 | 2 | 1 | 1 | 4 |
| 9 | 3 | 1 | 1 | 4 |
| 10 | 3 | 1 | 1 | 5 |
| 11 | 3 | 1 | 1 | 6 |
| 12 | 4 | 1 | 1 | 6 |

### Win Conditions

- **Town wins**: All Mafia players are eliminated
- **Mafia wins**: Mafia count ≥ Non-Mafia alive count

### Night Resolution

1. Mafia picks a target
2. Doctor picks someone to save
3. Inspector checks someone (result is private)
4. If Mafia's target = Doctor's save → no kill (someone was saved)
5. Otherwise → Mafia's target is eliminated

### Voting

- All alive players vote to eliminate a suspect
- Majority wins — tied vote = no elimination
- Host can also force-finalize the vote

## Project Structure

```
mafia-game/
├── server/               # Custom Node.js server
│   ├── index.ts          # Entry point: Express + Socket.IO + Next.js
│   ├── types.ts          # All server TypeScript types
│   ├── gameManager.ts    # In-memory room store
│   ├── gameLogic.ts      # Game rules (role assignment, night, voting, win)
│   └── socketHandlers.ts # All Socket.IO event handlers
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components (ui/, game/, layout/)
│   ├── contexts/         # React context providers
│   ├── hooks/            # Custom hooks
│   ├── lib/              # Utilities (socket, i18n, utils)
│   └── types/            # Client-side TypeScript types
└── ...config files
```

## Deployment on Render

1. Push your code to a GitHub repository.

2. Go to [render.com](https://render.com) and create a new **Web Service**.

3. Connect your GitHub repository.

4. Set the following:

   | Field | Value |
   |---|---|
   | **Environment** | Node |
   | **Build Command** | `npm install && npm run build` |
   | **Start Command** | `npm start` |
   | **Node Version** | 18 |

5. Add environment variables:

   | Key | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `PORT` | `10000` |

6. Click **Deploy**.

> Render free tier spins down after inactivity. Use the paid tier or Railway for always-on hosting.

## Deployment on Railway

1. Push to GitHub.

2. Create a new project on [railway.app](https://railway.app) → **Deploy from GitHub repo**.

3. Railway auto-detects Node.js. Set:

   | Key | Value |
   |---|---|
   | `NODE_ENV` | `production` |

   Railway injects `PORT` automatically.

4. Build Command: `npm install && npm run build`
5. Start Command: `npm start`

## Production Notes

- **In-memory state** means game rooms are lost on server restart. This is by design — no persistence required.
- Rooms are automatically cleaned up 10 minutes after a game ends.
- Socket.IO uses both WebSocket and polling transports for maximum compatibility.
- The custom server (`server/index.ts`) runs Next.js and Socket.IO on the same port, which is required for single-dyno hosting.
- For better scalability, add Redis + `socket.io-redis` adapter if running multiple server instances.

## Language Support

Toggle language with the **EN/عربي** button in the header. Arabic uses RTL layout automatically. The setting is persisted to `localStorage`.

## License

MIT
