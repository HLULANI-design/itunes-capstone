# 🎵 iTunes Search Capstone Project

A modern, full-stack web application built with React and Node.js that interfaces with the iTunes Search API. Users can search through the entire iTunes Store catalog, discover new media, and manage their personal favorites list.

## 📋 Table of Contents

- [🎯 Project Overview](#-project-overview)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [🚀 Quick Start](#-quick-start)
- [⚙️ Configuration](#️-configuration)
- [📡 API Documentation](#-api-documentation)
- [🔒 Security](#-security)
- [🎨 UI/UX Design](#-uiux-design)
- [🧪 Development](#-development)
- [📱 Screenshots](#-screenshots)
- [🚀 Deployment](#-deployment)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## 🎯 Project Overview

This capstone project demonstrates proficiency in modern full-stack development, showcasing:

- **Frontend Development**: React with Bootstrap for responsive, component-based architecture
- **Backend Development**: Express.js RESTful API with proper middleware architecture
- **API Integration**: Third-party API consumption with error handling and data transformation
- **Security Implementation**: JWT authentication for protected routes
- **State Management**: React hooks for complex application state
- **User Experience**: Intuitive search interface with favorites management

## ✨ Features

### 🎵 iTunes Search
- **Comprehensive Search**: Search across all iTunes Store content types
- **Media Type Filtering**: Specific searches for:
  - 🎵 Music (songs, albums, artists)
  - 🎬 Movies & Short Films
  - 📺 TV Shows
  - 🎧 Podcasts
  - 📚 Audiobooks & eBooks
  - 💻 Software & Apps
- **Rich Results**: Display album artwork, pricing, genres, and release dates
- **Direct iTunes Links**: One-click access to iTunes Store pages

### ❤️ Favorites Management
- **Add to Favorites**: Heart icon on each search result
- **Remove from Favorites**: Easy removal from favorites list
- **Duplicate Prevention**: Smart checking to prevent duplicate entries
- **Session Persistence**: Favorites maintained during browser session
- **Visual Indicators**: Clear distinction between favorited and non-favorited items

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Loading States**: Visual feedback during API calls
- **Error Handling**: User-friendly error messages
- **Vinyl Records Theme**: Custom background imagery and styling
- **Icons Integration**: Bootstrap Icons for enhanced visual appeal
- **Accessibility**: Proper ARIA labels and keyboard navigation

### 🔒 Security Features
- **JWT Authentication**: All API endpoints protected with JSON Web Tokens
- **CORS Configuration**: Secure cross-origin resource sharing
- **Input Validation**: Server-side validation for all user inputs
- **Error Sanitization**: Secure error messages without sensitive data exposure

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0**: Modern React with hooks and functional components
- **React Bootstrap 2.9.0**: Bootstrap components for React
- **Bootstrap 5.3.0**: CSS framework for responsive design
- **Axios 1.6.0**: HTTP client for API communication
- **Bootstrap Icons**: Comprehensive icon library

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js 4.18.2**: Fast, unopinionated web framework
- **Axios 1.6.0**: HTTP client for iTunes API integration
- **JSON Web Token 9.0.2**: JWT authentication implementation
- **CORS 2.8.5**: Cross-Origin Resource Sharing middleware
- **dotenv 16.3.1**: Environment variables management

## 📁 Project Structure

```
itunes-capstone/
├── backend/
│   ├── package.json              # Backend dependencies
│   ├── server.js                 # Express server configuration
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   └── routes/
│       ├── auth.js              # Authentication endpoints
│       └── search.js            # iTunes search endpoints
├── frontend/
│   ├── package.json              # Frontend dependencies
│   ├── public/
│   │   ├── index.html           # Main HTML file
│   │   └── images/              # Static image assets
│   └── src/
│       ├── App.js               # Main React component
│       ├── App.css              # Global styles
│       ├── index.js             # React DOM entry point
│       ├── components/
│       │   ├── SearchForm.js    # Search interface component
│       │   ├── SearchResults.js # Results display component
│       │   └── Favourites.js    # Favorites management component
│       ├── services/
│       │   └── api.js           # API communication service
│       └── assets/              # Component-specific assets
└── README.md                     # Project documentation
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v14.0.0 or higher)
- **npm** (v6.0.0 or higher) or **yarn**
- **Git** for version control

### Installation

#### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd itunes-capstone
```

#### 2. Backend Setup
```bash
cd backend
npm install
```

#### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

#### 4. Environment Variables (Optional)
Create a `.env` file in the backend directory:
```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
```

### Running the Application

#### Development Mode

1. **Start the Backend Server**
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
# or
npm start   # Standard node server
```
The backend server runs on `http://localhost:5000`

2. **Start the Frontend Application**
```bash
cd frontend
npm start
```
The frontend application runs on `http://localhost:3000`

3. **Access the Application**
Open your browser and navigate to `http://localhost:3000`

## ⚙️ Configuration

### Environment Variables

#### Backend (.env)
```env
# Server Configuration
PORT=5000                                    # Server port (default: 5000)
NODE_ENV=development                         # Environment mode

# JWT Security
JWT_SECRET=your-super-secret-jwt-key         # JWT signing secret (required)

# API Configuration
ITUNES_API_BASE=https://itunes.apple.com/search  # iTunes API endpoint
```

#### Frontend
The frontend automatically detects the backend URL at `http://localhost:5000/api`. For production, update the `API_BASE_URL` in [`frontend/src/services/api.js`](frontend/src/services/api.js).

## 📡 API Documentation

### Authentication Endpoints

#### Get JWT Token
```http
GET /api/auth/token
```
**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": "24h",
  "message": "Token generated successfully"
}
```

#### Verify Token
```http
POST /api/auth/verify
Content-Type: application/json

{
  "token": "your-jwt-token"
}
```

### Search Endpoints

#### iTunes Search
```http
GET /api/search?term=artists&media=music&limit=50
Authorization: Bearer your-jwt-token
```

**Parameters:**
- `term` (required): Search query string
- `media` (optional): Media type filter (`all`, `movie`, `podcast`, `music`, `audiobook`, `shortFilm`, `tvShow`, `software`, `ebook`)
- `limit` (optional): Number of results (1-200, default: 50)

**Response:**
```json
{
  "success": true,
  "resultCount": 25,
  "searchTerm": "artists",
  "mediaType": "music",
  "results": [
    {
      "trackId": 12345,
      "trackName": "Song Title",
      "collectionName": "Album Name",
      "artistName": "Artist Name",
      "artworkUrl100": "https://...100x100bb.jpg",
      "artworkUrl600": "https://...600x600bb.jpg",
      "releaseDate": "2023-01-01T00:00:00Z",
      "primaryGenreName": "Pop",
      "trackPrice": 1.29,
      "currency": "USD",
      "trackViewUrl": "https://music.apple.com/...",
      "kind": "song",
      "wrapperType": "track"
    }
  ]
}
```

### Error Handling

All API endpoints return standardized error responses:
```json
{
  "error": "Error type",
  "message": "User-friendly error description"
}
```

Common HTTP status codes:
- `400`: Bad Request (missing parameters, validation errors)
- `401`: Unauthorized (invalid or missing JWT token)
- `429`: Too Many Requests (rate limiting)
- `503`: Service Unavailable (iTunes API unavailable)

## 🔒 Security

### JWT Authentication
- **Token Generation**: Server generates JWT tokens with 24-hour expiration
- **Protected Routes**: All search endpoints require valid JWT tokens
- **Header Format**: `Authorization: Bearer <token>`
- **Secret Management**: JWT secrets stored in environment variables

### Data Validation
- **Input Sanitization**: All user inputs validated and sanitized
- **Parameter Validation**: Required parameters checked on all endpoints
- **Rate Limiting**: Built-in protection against API abuse

### CORS Configuration  
- **Origin Control**: CORS enabled for frontend domain
- **Method Restrictions**: Only necessary HTTP methods allowed
- **Header Validation**: Secure header configuration

## 🎨 UI/UX Design

### Visual Design
- **Modern Interface**: Clean, intuitive design with Bootstrap 5
- **Responsive Layout**: Mobile-first approach with breakpoints
- **Visual Hierarchy**: Clear content organization and typography
- **Loading States**: Skeleton screens and spinners for better UX

### User Experience
- **Search Experience**: Auto-focus search input, enter key submission
- **Results Display**: Grid layout with hover effects and transitions
- **Favorites Management**: One-click add/remove with visual feedback
- **Error Handling**: Contextual error messages and recovery suggestions

### Accessibility
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels and descriptions
- **Color Contrast**: WCAG compliant color combinations
- **Focus Management**: Clear focus indicators and logical tab order

## 🧪 Development

### Code Structure

#### Frontend Architecture
- **Functional Components**: Modern React with hooks
- **Component Composition**: Reusable, modular components
- **State Management**: useState and useEffect for local state
- **API Layer**: Centralized API communication in services/

#### Backend Architecture  
- **MVC Pattern**: Separation of routes, controllers, and models
- **Middleware Stack**: Authentication, CORS, and error handling
- **Route Organization**: Feature-based route separation
- **Error Handling**: Centralized error management

### Development Commands

#### Backend
```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
```

#### Frontend
```bash
npm start          # Start development server (port 3000)
npm run build      # Create production build
npm test           # Run test suite
npm run eject      # Eject from Create React App (irreversible)
```

### Code Style
- **ES6+ Features**: Modern JavaScript syntax and features
- **Component Naming**: PascalCase for components, camelCase for functions
- **File Organization**: Feature-based folder structure
- **Comments**: Comprehensive JSDoc comments for functions and components

## 🚀 Deployment

### Production Build

#### 1. Frontend Build
```bash
cd frontend
npm run build
```
This creates an optimized production build in the `build/` folder.

#### 2. Backend Configuration
```bash
cd backend
# Set production environment variables
export NODE_ENV=production
export JWT_SECRET=your-Production-jwt-secret
```

### Deployment Options

#### Option 1: Full-Stack on Heroku
```bash
# Backend deployment
cd backend
git add .
git commit -m "Deploy backend"
heroku create your-app-name-backend
heroku config:set JWT_SECRET=your-production-secret
git push heroku main

# Frontend deployment  
cd ../frontend
npm run build
# Deploy build folder to Netlify or Vercel
```

#### Option 2: Docker Deployment
```dockerfile
# Dockerfile example for backend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

#### Option 3: Traditional Server
```bash
# On your server
git clone <your-repo>
cd itunes-capstone/backend
npm install --production
pm2 start server.js --name itunes-backend

cd ../frontend  
npm install
npm run build
# Serve build folder with nginx or apache
```

### Production Considerations
- **Environment Variables**: Set secure JWT secrets and API URLs
- **HTTPS**: Enable SSL certificates for production
- **Rate Limiting**: Implement request rate limiting
- **Monitoring**: Add logging and error tracking (Sentry, LogRocket)
- **CDN**: Serve static assets through CDN for better performance

## 📱 Screenshots

### Desktop Interface
![iTunes Search Desktop](https://via.placeholder.com/800x600?text=Desktop+Search+Interface)

### Mobile Interface  
![iTunes Search Mobile](https://via.placeholder.com/400x800?text=Mobile+Responsive+Design)

### Search Results
![Search Results](https://via.placeholder.com/800x600?text=Search+Results+Grid)

### Favorites Management
![Favorites List](https://via.placeholder.com/800x600?text=Favorites+Management)

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Getting Started
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Follow the existing code style and conventions
4. Write clear commit messages
5. Test your changes thoroughly

### Pull Request Process
1. Update documentation for any new features
2. Add tests for new functionality
3. Ensure all tests pass
4. Update the README if needed
5. Submit a pull request with a clear description

### Code Style Guidelines
- Use ESLint and Prettier configurations
- Write meaningful variable and function names  
- Add JSDoc comments for public APIs
- Follow React best practices and hooks patterns
- Maintain consistent indentation (2 spaces)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **iTunes Search API**: Apple Inc. for providing the comprehensive iTunes Store API
- **React Team**: For the incredible React framework
- **Bootstrap Team**: For the responsive CSS framework
- **Express.js Community**: For the lightweight web framework
- **Open Source Community**: For the countless libraries and tools that made this project possible

## 📞 Support

If you have any questions, issues, or suggestions:

- **Create an Issue**: Use the GitHub issue tracker
- **Email**: [your-email@example.com]
- **Documentation**: Check this README and inline code comments

---

**Built with ❤️ by [Your Name]**  
*Part of Web Development Capstone Project*

---

### Quick Links
- [🚀 Quick Start](#-quick-start)
- [📡 API Documentation](#-api-documentation)  
- [🧪 Development](#-development)
- [🚀 Deployment](#-deployment)
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up environment variables** (optional)
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   # or for development with auto-restart:
   npm run dev
   ```
   The backend will run on `http://localhost:5000`

2. **Start the frontend application**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

3. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

## 📁 Project Structure

```
itunes-capstone/
├── backend/
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── search.js            # iTunes search routes
│   ├── .env                     # Environment variables
│   ├── package.json             # Backend dependencies
│   └── server.js                # Express server entry point
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── Favourites.js    # Favorites list component
│   │   │   ├── SearchForm.js    # Search input component
│   │   │   └── SearchResults.js # Results display component
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.js               # Main React component
│   │   ├── App.css              # Styling
│   │   └── index.js             # React entry point
│   └── package.json             # Frontend dependencies
└── README.md                    # This file
```

## 🔧 API Endpoints

### Authentication
- `GET /api/auth/token` - Generate JWT token
- `POST /api/auth/verify` - Verify token validity

### Search
- `GET /api/search` - Search iTunes API (Protected)
  - Query params: `term` (required), `media`, `limit`
- `GET /api/media-types` - Get available media types

### Health Check
- `GET /health` - Server status check

## 🎨 Media Types Supported

- **All**: Search all content types
- **Movies**: Feature films and movies
- **Podcasts**: Audio and video podcasts
- **Music**: Songs, albums, and music videos
- **Audiobooks**: Spoken audio books
- **Short Films**: Short format videos
- **TV Shows**: Television series and episodes
- **Software**: Mac and iOS applications
- **eBooks**: Digital books and publications

## 🔒 Security Features

- **JWT Authentication**: All search requests require valid tokens
- **CORS Protection**: Configured for frontend-backend communication
- **Input Validation**: Server-side validation of search parameters
- **Error Handling**: Secure error messages without sensitive data exposure

## 🏗️ Architecture

The application follows a clean separation of concerns:

- **Frontend (React)**: Handles user interface and user experience
- **Backend (Express)**: Manages API requests, authentication, and iTunes integration
- **iTunes API**: External service for content data

## 📝 Development Notes

### Key Design Decisions
- **No User Authentication**: As specified, users don't need to register or login
- **No Data Persistence**: Favorites are stored in memory and reset on page refresh
- **Session-based**: User data is maintained only during the current session

### Testing
Run the application locally and test:
- Search functionality with different media types
- Adding/removing favorites
- Error handling (try searching with no internet)
- Responsive design on different screen sizes

## 🔮 Future Enhancements (Optional)

- User authentication and persistent favorites
- Advanced filtering and sorting options
- Detailed item view with additional information
- Playlist creation functionality
- Social sharing features

## 👨‍💻 Author

Created by Hlulani Ndlovu as part of the HyperionDev Full Stack Development Capstone Project.

## 📄 License

This project is for educational purposes as part of a coding bootcamp capstone project.

---

**Happy Searching! 🎵📱📚**