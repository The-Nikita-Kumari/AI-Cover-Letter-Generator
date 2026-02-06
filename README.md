# AI Cover Letter Generator

A professional web application that generates personalized cover letters using Google Gemini API. Built with vanilla JavaScript, HTML, and CSS.

## 🎯 Features

- **AI-Powered Generation**: Uses Google Gemini API to create professional cover letters
- **Clean UI**: Modern, responsive design with smooth animations
- **Copy to Clipboard**: One-click copy functionality
- **Form Validation**: Ensures all required fields are filled

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-cover-letter-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Open `.env` and add your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Get your Gemini API key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the key and paste it in your `.env` file

5. **Run the development server**
   ```bash
   npm run dev
   ```
   
   The app will open at `http://localhost:5173`

## 📁 Project Structure

```
ai-cover-letter-generator/
├── index.html         # Main HTML file with form structure
├── styles.css         # Styling and responsive design
├── app.js             # JavaScript logic and API integration
├── package.json       # Project dependencies
├── .env.example       # Environment variables template
├── .gitignore         # Git ignore rules (includes .env)
└── README.md          # Project documentation
```

## 🔒 Security Best Practices

**IMPORTANT**: This project implements proper API key security:

- ✅ API key stored in `.env` file
- ✅ `.env` file added to `.gitignore`
- ✅ `.env.example` provided as template (without actual key)
- ✅ Using Vite's `import.meta.env` for environment variables

**Never commit your `.env` file or API keys to GitHub!**

## 🎨 How It Works

1. **User Input**: User fills in their name, job role, company, and skills
2. **Prompt Engineering**: App constructs a detailed prompt for Gemini
3. **API Call**: Sends request to Google Gemini API
4. **Loading State**: Shows spinner and "Generating..." message
5. **Display Result**: Shows generated cover letter with copy button
6. **Copy Function**: Allows user to copy letter to clipboard

## 📝 Prompt Engineering

The app uses a structured prompt that includes:
- Candidate information (name, role, skills)
- Optional job description
- Clear instructions for tone and format
- Specific requirements for professional output

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Build Tool**: Vite (for development server and env variables)
- **API**: Google Gemini API
- **Styling**: Custom CSS with gradient backgrounds and animations

## 🚀 Deployment

To build for production:

```bash
npm run build
```

This creates a `dist/` folder with optimized files.

**Before deploying:**
- Set up environment variables on your hosting platform
- Never expose your API key in client-side code
- Consider implementing rate limiting for production use

## ⚠️ Important Notes

1. **API Key Security**: The current implementation uses client-side API calls. For production, consider using a backend proxy to hide your API key.

2. **Rate Limits**: Google Gemini free tier has rate limits. Monitor your usage.

3. **Error Handling**: The app includes error handling for API failures and invalid responses.