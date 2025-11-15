# 🤖 AI-Powered Travel Assistant

Welcome to the AI-Powered Travel Assistant! This is a modern, multimodal web application designed to be your ultimate travel companion. Leveraging the power of the Google Gemini API, this assistant can answer your travel questions, identify landmarks from photos, create social media captions, analyze reviews, and even plan detailed, day-by-day itineraries based on your personal preferences.

![AI Travel Assistant Screenshot](https://storage.googleapis.com/aistudio-ux-team/prompts/12a.png)

## ✨ Features

- **Question Answering**: Ask any travel-related question and get instant, helpful answers.
- **Landmark Recognition**: Upload a photo of a landmark, and the AI will identify it and provide historical context.
- **Image Captioning**: Generate witty and engaging social media captions for your travel photos.
- **Text Summarization**: Paste a long travel guide or article to get a concise summary.
- **Sentiment Analysis**: Understand the sentiment (Positive, Negative, Neutral) of hotel or attraction reviews.
- **Detailed Itinerary Planning**: Specify your destination, dates, budget, and interests to receive a complete, day-by-day travel plan.
- **Multimodal Interaction**: Seamlessly switch between text-only and image-based queries.
- **Responsive Design**: A clean, mobile-friendly UI that works beautifully on any device.

## 🛠️ Tech Stack

- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS for a modern, utility-first design
- **AI Integration**: Google Gemini API (`@google/genai`)
- **Markdown Rendering**: `marked` library for rich text formatting in AI responses.

---

## ⚙️ Local Setup and Configuration

Follow these steps to get the Travel Assistant running on your local machine.

### 📋 Prerequisites

- **Node.js**: Make sure you have Node.js installed (version 18.x or higher is recommended). You can download it from [nodejs.org](https://nodejs.org/).
- **npm**: A package manager for JavaScript, which comes bundled with Node.js.
- **Gemini API Key**: You need an API key from Google AI Studio to use the application.

### Step 1: Clone the Repository

First, clone the project files to your local machine using Git.

```bash
git clone <repository-url>
cd <repository-folder>
```

### Step 2: Install Dependencies

Install all the necessary project dependencies using npm.

```bash
npm install
```

### Step 3: Environment Configuration (.env file)

This is a crucial step for connecting the application to the Gemini API.

1.  **Create a `.env` file** in the root directory of the project. This file will store your secret API key.

    ```bash
    # For Windows Command Prompt
    copy .env.example .env

    # For Windows PowerShell or other terminals (Git Bash, etc.)
    cp .env.example .env
    ```
    *If an `.env.example` file is not provided, simply create a new file named `.env`.*


### Step 4: Run the Application

Once the dependencies are installed and the `.env` file is configured, you can start the local development server.

```bash
npm run dev
```