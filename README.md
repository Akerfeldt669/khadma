# Khadma 🔧

A modern mobile application that connects users with skilled artisans and service professionals in their area. Find plumbers, electricians, painters, carpenters, and other professionals with ease.

## Features

✨ **Browse Artisans** - Explore a wide variety of service professionals organized by category:

- Plombier (Plumbers)
- Electricians
- Painters
- Carpenters
- And more...

🔍 **Smart Search & Discovery** - AI-powered search functionality to help you find the right professional for your needs

📱 **User Profiles** - Build your professional profile and manage your service requests

💬 **Service Requests** - Create and track service requests with real-time status updates

🎙️ **Voice Features** - Voice-to-text capabilities for easy communication

🔐 **Secure Backend** - Powered by Supabase for reliable and secure data management

🎨 **Modern UI** - Clean, intuitive interface with dark/light mode support

## Tech Stack

- **Frontend**: React Native, Expo, TypeScript
- **Navigation**: Expo Router
- **Backend**: Supabase (PostgreSQL)
- **UI Components**: Custom components with React Native
- **Icons**: Expo Vector Icons
- **API Integration**: Groq AI
- **State Management**: React Hooks
- **Styling**: React Native StyleSheet
- **Package Manager**: npm

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- An active Supabase project
- Groq API key (for AI features)

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Akerfeldt669/khadma.git
   cd khadma
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Update `.env` with your credentials:

   ```
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
   GROQ_API_KEY=your_groq_api_key
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

## Available Scripts

- `npm start` - Start the development server
- `npm run android` - Run on Android emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint for code quality checks
- `npm run reset-project` - Reset the project to initial state

## Project Structure

```
khadma/
├── app/                    # App navigation and screens
│   ├── (tabs)/            # Tab-based navigation
│   │   ├── index.tsx      # Home/Browse artisans
│   │   ├── explore.tsx    # Explore section
│   │   ├── profile.tsx    # User profile
│   │   ├── requests.tsx   # Service requests
│   │   └── _layout.tsx    # Tab layout
│   ├── artisan/           # Artisan detail pages
│   ├── settings.tsx       # App settings
│   ├── modal.tsx          # Modal screens
│   └── _layout.tsx        # Root layout
├── components/            # Reusable React components
│   ├── ui/               # UI component library
│   └── ...               # Other components
├── constants/            # App constants and theme
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
│   ├── supabase.ts      # Supabase client setup
│   └── groq.ts          # Groq API integration
├── assets/              # Images and static assets
├── scripts/             # Utility scripts
└── package.json         # Project dependencies
```

## Core Features

### 1. Browse & Discover

Users can browse through different artisan categories and filter by services. Each artisan has a detailed profile with ratings, reviews, and availability.

### 2. Service Requests

Create new service requests, track their status, and communicate with assigned professionals.

### 3. User Profiles

Manage your profile, set preferences, and view your service history.

### 4. AI-Powered Search

Integrated with Groq AI for intelligent search suggestions and recommendations.

## API Integration

### Supabase

The app uses Supabase for:

- User authentication
- Artisan profiles and listings
- Service request management
- Real-time data synchronization

### Groq API

Integrated for:

- AI-powered search and recommendations
- Natural language processing

## Development

### Code Style

The project uses ESLint for code quality. Run the linter with:

```bash
npm run lint
```

### TypeScript

Full TypeScript support is enabled for type safety across the application.

## Building for Production

### Android

```bash
eas build --platform android
```

### iOS

```bash
eas build --platform ios
```

### Web

```bash
npm run web
```

## Environment Setup

The app supports multiple environments through environment variables. Configuration is handled in `.env` files.

**Supported Environment Variables:**

- `EXPO_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `GROQ_API_KEY` - Groq API key for AI features

## Performance

- Optimized bundle size with lazy loading
- Efficient state management with React Hooks
- Image optimization with Expo Image
- Native performance with React Native

## Security

- Secure API communication over HTTPS
- Environment variables for sensitive data
- Supabase authentication and authorization
- Input validation and sanitization

## Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, issues, or feature requests, please open an issue on GitHub or contact the development team.

## Roadmap

- [ ] Payment integration
- [ ] Advanced filtering options
- [ ] Rating and review system
- [ ] Appointment scheduling
- [ ] Push notifications
- [ ] Multi-language support
- [ ] Video consultations
- [ ] Service insurance integration

## Acknowledgments

- Built with [Expo](https://expo.dev)
- Backend powered by [Supabase](https://supabase.com)
- AI features by [Groq](https://groq.com)
- Icons by [Expo Vector Icons](https://icons.expo.fyi)

---

**Made with ❤️ by the Khadma team**

For the latest updates, visit [GitHub Repository](https://github.com/Akerfeldt669/khadma)
