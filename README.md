# AI Career Assistant Frontend

A modern, responsive React frontend for your Spring Boot AI project. This application provides a beautiful dark-mode interface for generating resumes, cover letters, and interacting with an AI chatbot.

## Features

- 🎨 **Modern Dark Theme** - Apple-inspired design with smooth animations
- 📄 **Resume Generator** - Create professional PDF resumes
- 💌 **Cover Letter Generator** - Generate tailored cover letters
- 🤖 **AI Chatbot** - Interactive chat interface with your AI assistant
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- ✨ **Smooth Animations** - Powered by Framer Motion
- 🎯 **Form Processing** - Smart handling of multi-line and comma-separated inputs

## Tech Stack

- **React 18** with functional components and hooks
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Axios** for API calls
- **React Scripts** for development

## Prerequisites

Before running this frontend, make sure your Spring Boot backend is running on `http://localhost:8080` with the following endpoints:

- `POST /api/generate/resume` - Accepts ResumeRequest JSON, returns PDF
- `POST /api/generate/cover-letter` - Accepts ResumeRequest JSON, returns PDF
- `GET /api/chatbot?Prompt=<message>` - Accepts a message, returns AI response

## Installation & Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Start the development server:**

   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── api/
│   ├── axios.js          # Axios configuration
│   └── resumeApi.js      # API service functions
├── components/
│   ├── ResumeForm.jsx    # Resume generation form
│   ├── CoverLetterForm.jsx # Cover letter form
│   └── ChatBot.jsx       # AI chatbot interface
├── App.jsx               # Main application component
├── App.css               # Custom styles
├── index.js              # Application entry point
└── index.css             # Global styles
```

## Usage

### Resume Generator

1. Fill in your personal information
2. Add your professional summary
3. List your skills (comma-separated or line-separated)
4. Add work experiences (separate entries with double line breaks)
5. Include your projects (separate entries with double line breaks)
6. Click "Generate Resume PDF" to download

### Cover Letter Generator

- Same form fields as resume generator
- Generates a tailored cover letter based on your information

### AI Chatbot

- Type your message in the input field
- Get instant AI responses
- Perfect for career advice and resume tips
- Messages appear with smooth fade-in animations

## API Integration

The frontend is configured to communicate with your Spring Boot backend:

- **Base URL**: `http://localhost:8080/api`
- **Resume Generation**: Sends JSON payload, receives PDF blob
- **Cover Letter Generation**: Same as resume
- **Chatbot**: Sends GET request with URL-encoded prompt

## Customization

### Styling

- All styles use TailwindCSS utility classes
- Dark theme colors are defined in the components
- Custom animations in `App.css`

### API Configuration

- Update the base URL in `src/api/axios.js` if your backend runs on a different port
- Modify request/response interceptors as needed

### Components

- All components are modular and can be easily customized
- Forms use controlled components with React hooks
- Animations use Framer Motion for smooth transitions

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues:

1. Check that your Spring Boot backend is running on port 8080
2. Verify all API endpoints are accessible
3. Check the browser console for any error messages
4. Ensure all dependencies are installed correctly

---

**Note**: Make sure your Spring Boot backend is running before starting the frontend development server.

