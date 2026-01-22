# Google Auth Dashboard

A simple Node.js application demonstrating Google OAuth 2.0 authentication using Express, Passport.js, and Cookie Session.

## Features

- **Google Authentication**: Secure login using Google accounts via `passport-google-oauth20`.
- **Session Management**: User sessions persisted using `cookie-session`.
- **Protected Routes**: Middleware to ensure only authenticated users can access specific endpoints.
- **Frontend Integration**: Simple HTML/CSS/JS frontend served from the `public` directory.

## Technology Stack

- **Backend**: Node.js, Express
- **Authentication**: Passport.js
- **Session**: cookie-session
- **Frontend**: HTML5, CSS3, Vanilla JavaScript

## Project Structure

```text
Auth-app/
├── api/
│   └── index.js            # Vercel serverless function entry
├── public/
│   ├── dashboard.html      # Protected dashboard page
│   ├── index.html          # Public landing/login page
│   ├── script.js           # Client-side logic
│   └── style.css           # Global styles
├── auth.js                 # Passport configuration and strategy
├── package.json            # Project dependencies and scripts
├── server.js               # Main Express application server
└── vercel.json             # Vercel deployment configuration
```

## Prerequisites

Before running this application, you need:

- [Node.js](https://nodejs.org/) installed on your machine.
- A Google Cloud Platform project with OAuth 2.0 credentials configured.

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd Auth-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Configuration:**
    Create a `.env` file in the root directory and add the following variables:

    ```env
    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret
    CALLBACK_URL=http://localhost:3000/auth/google/callback
    SESSION_SECRET=your_random_session_secret_key
    PORT=3000
    ```

    > **Note:** For `CALLBACK_URL`, ensure it matches exactly what you configured in the Google Cloud Console.

## Usage

### Development Mode
Run the application with `nodemon` for hot-reloading:

```bash
npm run dev
```

### Production Mode
Start the server normally:

```bash
npm start
```

Visit `http://localhost:3000` in your browser.

## API Endpoints

-   `GET /`: Home page (public).
-   `GET /auth/google`: Initiates Google OAuth flow.
-   `GET /auth/google/callback`: Callback URL for Google OAuth.
-   `GET /auth/logout`: Logs out the user and destroys the session.
-   `GET /dashboard.html`: Protected dashboard page (redirects to / if not logged in).
-   `GET /user`: Returns the authenticated user's profile data (JSON).

## Deployment

This project includes a `vercel.json` configuration for easy deployment on [Vercel](https://vercel.com/).

### Local Deployment

To run the application locally (simulating a production environment):

1.  Ensure all dependencies are installed and `.env` is configured.
2.  Run the start command:
    ```bash
    npm start
    ```
3.  Open `http://localhost:3000` in your browser.

### Deploying to Vercel

1.  Install the Vercel CLI: `npm i -g vercel`
2.  Run `vercel` from the project root.
3.  Set the environment variables (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`, `CALLBACK_URL`) in your Vercel project dashboard settings.
    *   *Note on `CALLBACK_URL`*: In production, update this to your Vercel deployment URL (`https://auth-app-one-alpha.vercel.app`).

## License

This project is licensed under the ISC License.

## Author

Taimoor Sajjad
BS Information Technology
MERN Intern / Junior Backend Developer
