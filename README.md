# Full-Stack Spotify Clone 🎵

A premium, AI-enhanced music streaming experience built with **Next.js 15**, **MongoDB**, and **Tailwind CSS**.

## 🚀 Features

- **Full-Stack Authentication**: Secure login and signup with activity persistence via MongoDB.
- **AI/ML Learning System**: The app intelligently learns your favorite artists from your search history and populates your sidebar dynamically.
- **Dynamic Dashboard**: Personalized "Jump back in" and "Favorites" sections that evolve as you listen.
- **Library Management**: Create custom playlists, like songs, and manage your profile.
- **Premium Now Playing**: Detailed right-panel with high-res artwork and artist credits.
- **MongoDB Persistence**: Your play history, playlists, and liked songs are synced to the cloud.
- **Responsive Design**: Fully optimized for mobile and desktop with dark mode support.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Database**: [MongoDB](https://www.mongodb.com/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management**: React Context API (Auth, Player, Theme)
- **Icons**: [Boxicons](https://boxicons.com/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

## ⚙️ Setup Instructions

1.  **Clone the repository**:
    ```bash
    git clone <your-repo-url>
    cd next-app
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Variables**:
    Create a `.env.local` file in the root directory and add your MongoDB URI:
    ```env
    MONGODB_URI=your_mongodb_connection_string
    ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  **Admin Access**:
    Login with `admin12@gmail.com` and `Admin@123` to access the full library immediately.

## 🤖 AI/ML Simulation
The app uses a simulated learning algorithm to build your profile. Standard users start with an empty sidebar; as you search for artists in the top navigation bar, the app "learns" your interests and adds those artists to your permanent sidebar collection.

## 📄 License
MIT License
