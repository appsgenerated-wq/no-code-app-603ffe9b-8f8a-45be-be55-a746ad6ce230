# FlavorFinds - A Manifest-Powered Recipe App

Welcome to FlavorFinds, a modern web application for discovering, creating, and sharing recipes. This project is built entirely on React for the frontend and Manifest for the backend, demonstrating a complete full-stack solution using the Manifest SDK.

## ✨ Features

- **User Authentication**: Secure user signup and login handled by Manifest.
- **Recipe Management**: Authenticated users can create, view, update, and delete their own recipes.
- **Public Recipe Discovery**: All visitors can browse the collection of recipes.
- **Rich Recipe Details**: Recipes include titles, descriptions, ingredients, instructions, cooking times, and photos.
- **Built-in Admin Panel**: Comes with a complete admin interface provided by Manifest for managing users, recipes, and reviews.

## 🛠️ Tech Stack

- **Backend**: Manifest (handling database, API, authentication, file storage, and business logic).
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **API Communication**: Manifest SDK (`@mnfst/sdk`)

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- Node.js (v18 or later)
- npm, pnpm, or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd flavor-finds
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env.local` file in the root of the project and add the following variables provided by your Manifest backend deployment:
    ```
    VITE_BACKEND_URL=your_manifest_backend_url
    VITE_APP_ID=your_manifest_app_id
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application should now be running at `http://localhost:5173`.

## 🔑 Admin Access

Manifest automatically generates a powerful admin panel for your application.

- **URL**: `your_manifest_backend_url/admin`
- **Default Email**: `admin@manifest.build`
- **Default Password**: `admin`

From the admin panel, you can manage all users, recipes, and reviews, providing full control over your application's data.