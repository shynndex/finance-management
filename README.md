# Personal Finance Manager

A multi-platform personal finance management application with social login support.

## Project Structure

- `backend/`: Golang backend with Gin framework
- `frontend/`: ReactJS web frontend
- `mobile/`: Flutter mobile application

## Setup Instructions

### Backend (Golang)

1. Install dependencies:
```bash
cd backend
go mod init finance-app
go get -u github.com/gin-gonic/gin
go get -u github.com/mattn/go-sqlite3
go get -u github.com/dgrijalva/jwt-go
go get -u github.com/markbates/goth
go get -u golang.org/x/crypto/bcrypt
```

2. Create `.env` file:
```
PORT=8080
JWT_SECRET=your_jwt_secret_here
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

3. Run the server:
```bash
go run .
```

### Frontend (ReactJS)

1. Install a local web server (e.g., Live Server VSCode extension)

2. Open `frontend/index.html` in a web browser or serve it using a local web server

### Mobile (Flutter)

1. Install Flutter dependencies:
```bash
cd mobile
flutter pub get
```

2. Configure OAuth for Google Sign-In:
   - Update Android configuration in `android/app/build.gradle`
   - Add OAuth configuration in iOS project

3. Run the app:
```bash
flutter run
```

## Features

1. User Authentication
   - Email/Password registration and login
   - Google Sign-In integration
   - JWT-based authentication

2. Transaction Management
   - Add income/expense transactions
   - View transaction history
   - Delete transactions

3. Financial Reports
   - View total income and expenses
   - Check current balance
   - Visual charts for financial overview

4. Multi-platform Support
   - Web interface using ReactJS
   - Mobile app using Flutter
   - RESTful API using Golang

5. Internationalization
   - English language support
   - Vietnamese language support (optional)

## Development Notes

### API Endpoints

- POST `/register` - User registration
- POST `/login` - User login
- GET `/auth/google` - Google OAuth login
- POST `/transactions` - Create transaction
- GET `/transactions` - List transactions
- DELETE `/transactions/:id` - Delete transaction
- GET `/reports` - Get financial report

### Security

- Passwords are hashed using bcrypt
- JWT tokens for API authentication
- OAuth 2.0 for Google Sign-In

## Build Instructions

### Backend
```bash
cd backend
go build
```

### Frontend
The frontend is static HTML/JS and doesn't require building.

### Mobile
```bash
cd mobile
flutter build apk  # For Android
flutter build ios  # For iOS
```

## License

This project is licensed under the MIT License.