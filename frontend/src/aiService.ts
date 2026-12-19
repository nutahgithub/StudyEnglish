import { GoogleGenAI } from '@google/genai';

// Initialize Gemini client using GEMINI_API_KEY from environment or user-provided key
export const getGeminiResponse = async (
  prompt: string,
  context?: {
    unitTitle?: string;
    theoryContent?: string;
    questionPrompt?: string;
    userAnswer?: string;
    correctAnswer?: string;
  },
  apiKey?: string
): Promise<string> => {
  const activeKey = apiKey || import.meta.env.VITE_GEMINI_API_KEY || '';

  if (!activeKey) {
    // Provide a helpful, intelligent local assistant response when no API key is added yet
    return `💡 **Gợi ý tự động từ trợ lý B1:**
- **Bài học:** ${context?.unitTitle || 'Destination B1'}
- **Ngữ cảnh câu hỏi:** "${context?.questionPrompt || 'N/A'}"
- **Đáp án chuẩn:** "${context?.correctAnswer || 'N/A'}"

*Giải thích nhanh:* Trong giáo trình Destination B1, cấu trúc ngữ pháp và cụm từ vựng này tuân theo quy tắc chia thì hoặc đi kèm giới từ cố định. Bạn hãy xem lại mục **Theory Reference** ở phía trên để đối chiếu chi tiết nhé!
*(Để trò chuyện và hỏi sâu với AI Google Gemini 2.5 Flash, bạn có thể nhập Gemini API Key ở góc trên của màn hình bất cứ lúc nào).*`;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: activeKey });
    
    let systemInstruction = `Bạn là một trợ lý giáo viên tiếng Anh nhiệt tình, sư phạm và dễ hiểu cho người học theo giáo trình Destination B1: Grammar & Vocabulary.
Nhiệm vụ của bạn là giải thích cặn kẽ cho học viên hiểu TẠI SAO một câu lại đúng hoặc sai, nguồn gốc quy tắc ngữ pháp hoặc cách dùng từ vựng, đưa ra ví dụ dễ hiểu và lời khuyên ghi nhớ bằng tiếng Việt một cách thân thiện.`;

    let userMessage = prompt;
    if (context) {
      userMessage = `[Bối cảnh bài học: Destination B1 - ${context.unitTitle || ''}]
[Câu hỏi bài tập: ${context.questionPrompt || ''}]
[Học viên trả lời: ${context.userAnswer || 'Chưa có'}]
[Đáp án đúng trong sách: ${context.correctAnswer || ''}]

Câu hỏi của học viên: ${prompt}`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction
      }
    });

    return response.text || "Xin lỗi, AI tạm thời chưa có câu trả lời. Bạn thử hỏi lại nhé!";
  } catch (error: any) {
    console.error("Gemini AI Error:", error);
    return `⚠️ Lỗi khi kết nối với Gemini AI: ${error.message || 'Kiểm tra lại API Key của bạn'}`;
  }
};

