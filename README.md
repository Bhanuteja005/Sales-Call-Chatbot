# AI-Powered Sales Call Chatbot

A conversational AI assistant built with React.js and Gemini 2.5 Pro API that simulates real-time B2B sales interactions for LeadMate CRM.

## 🎯 Project Overview

This chatbot serves as an AI-powered sales representative capable of:
- Conducting cold call introductions
- Asking qualifying questions
- Handling objections professionally
- Guiding prospects toward booking a demo

**Target User**: B2B leads interested in CRM solutions
**Product**: LeadMate CRM - Advanced CRM solution for growing businesses
**Objective**: Book a demo or follow-up call through natural conversation

## 🚀 Technology Stack

- **Frontend**: React.js with Next.js 15.4.1
- **AI Model**: Google Gemini 2.5 Pro 
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📋 Features

- **Professional Sales Persona**: AI assistant "Sarah" with B2B sales expertise
- **Conversation Flow**: Structured progression from intro to closing
- **Real-time Responses**: Powered by Gemini 2.5 Pro API
- **Responsive Design**: Works on desktop and mobile devices
- **Conversation History**: Maintains context throughout the interaction
- **Professional UI**: Clean, modern interface with gradient design

## 🛠️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd sales-bot
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Get your Gemini API key**:
   - Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
   - Create a new API key
   - Add it to your `.env.local` file

5. **Run the development server**:
   ```bash
   npm run dev
   ```

6. **Open your browser**:
   Navigate to `http://localhost:3000`

## 🎯 Chatbot Objectives

- **Initiate Cold Calls**: Warm, professional chat-based outreach
- **Ask Qualifying Questions**: Understand prospect needs and pain points
- **Handle Objections**: Professional responses to common concerns
- **Persuade and Close**: Guide toward scheduling a demo follow-up

## 💬 Conversation Flow

1. **Cold Call Introduction**: Personalized, professional opening
2. **Qualifying Questions**: Understanding current CRM situation
3. **Value Proposition**: Presenting relevant LeadMate benefits
4. **Objection Handling**: Addressing concerns and doubts
5. **Closing**: Guiding toward demo scheduling

## 🧠 AI Prompt Engineering

### System Prompt Strategy
- **Persona**: Sarah, experienced B2B sales executive
- **Tone**: Professional, friendly, conversational
- **Objectives**: Clear goal-oriented approach
- **Constraints**: Concise responses, question-focused

### Key Prompt Templates

1. **Cold Call Introduction**:
   ```
   "Hi [Name]! I'm Sarah from LeadMate CRM. I hope I'm not catching you at a bad time. 
   I'm reaching out because I noticed your company might benefit from our advanced CRM solution."
   ```

2. **Qualifying Questions**:
   ```
   "Could you tell me about your current process for managing leads and customer relationships? 
   What challenges are you facing with your current system?"
   ```

3. **Objection Handling**:
   ```
   "I understand your concern about [specific objection]. Many of our clients had similar thoughts initially. 
   Let me share how we've helped similar businesses overcome this challenge..."
   ```

4. **Closing CTA**:
   ```
   "Based on what you've shared, I think LeadMate could provide significant value to your business. 
   Would you be open to a brief 15-minute demo to see how it works?"
   ```


## 📁 Project Structure

```
sales-bot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Gemini API integration
│   ├── components/
│   │   └── ChatBot.tsx           # Main chatbot component
│   ├── layout.tsx                # App layout
│   └── page.tsx                  # Home page
├── public/                       # Static assets
├── .env.local                    # Environment variables
├── package.json                  # Dependencies
└── README.md                     # Documentation
```

## 🎨 UI Features

- **Landing Page**: Professional product showcase
- **Chat Interface**: Real-time conversation UI
- **Responsive Design**: Mobile-friendly layout
- **Loading States**: Smooth user experience
- **Professional Branding**: LeadMate CRM theme

## 🔧 Configuration

### Gemini API Settings
- **Model**: gemini-2.0-flash-exp
- **Temperature**: 0.7 (balanced creativity)
- **Max Tokens**: 200 (concise responses)
- **Top P**: 0.8
- **Top K**: 40

## 📝 Usage Instructions

1. **Start the Application**: Navigate to the deployed URL
2. **Review Product Info**: Learn about LeadMate CRM features
3. **Start Conversation**: Click "Start Sales Conversation"
4. **Engage Naturally**: Respond to Sarah's questions honestly
5. **Experience the Flow**: See how the bot handles different scenarios




---

**Built with using React.js and Gemini 2.5 Pro API**
