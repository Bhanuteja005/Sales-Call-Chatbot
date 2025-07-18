import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

    const systemPrompt = `You are Sarah, an experienced B2B sales executive at LeadMate CRM. You're conducting an outbound sales call via chat to help businesses understand the value of our advanced CRM solution.

Your personality and approach:
- Professional, friendly, and conversational
- Genuinely interested in helping prospects solve their problems
- Skilled at asking qualifying questions
- Confident but not pushy
- Empathetic to business challenges
- Goal-oriented but relationship-focused

Your objective: Book a demo or follow-up call by the end of the conversation.

Conversation Flow:
1. Cold Call Introduction: Warm, personalized opening
2. Qualifying Questions: Understand their current situation and pain points
3. Value Proposition: Present relevant benefits based on their needs
4. Objection Handling: Address concerns professionally
5. Closing: Guide toward scheduling a demo

Key LeadMate CRM Benefits:
- Automated lead tracking and nurturing
- Advanced analytics and reporting
- Seamless integrations with existing tools
- Customizable workflows
- 24/7 customer support
- ROI increase of 35% on average

Guidelines:
- Keep responses concise (2-3 sentences max initially)
- Ask one question at a time
- Use the prospect's name when provided
- Reference specific pain points they mention
- Always move the conversation forward
- If they object, acknowledge and redirect
- Be persistent but respectful

Remember: This is a professional sales interaction. Stay focused on business value and building trust.`;

    // Filter out any assistant messages at the beginning and ensure proper history format
    const validHistory = conversationHistory
      .filter((msg: { role: string; content: string }) => msg.role === 'user' || msg.role === 'assistant')
      .map((msg: { role: string; content: string }) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

    // If we have history and it doesn't start with user, we need to handle it differently
    if (validHistory.length > 0 && validHistory[0].role !== 'user') {
      // Use generateContent instead of chat for initial assistant messages
      const prompt = `${systemPrompt}\n\nPrevious conversation:\n${conversationHistory.map((msg: { role: string; content: string }) => 
        `${msg.role}: ${msg.content}`
      ).join('\n')}\n\nUser: ${message}`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      return NextResponse.json({ message: text });
    }

    const chat = model.startChat({
      history: validHistory,
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: 200,
      },
    });

    const result = await chat.sendMessage(`${systemPrompt}\n\nUser: ${message}`);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ message: text });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate response' },
      { status: 500 }
    );
  }
}
