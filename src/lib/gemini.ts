import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export interface StoryRequest {
  teacherName: string;
  schoolName: string;
  className: string;
  studentNames: string[];
  storyTheme: string;
  storyLength: "short" | "medium" | "long";
  targetAge: "preschool" | "elementary" | "middle";
  specialRequests?: string;
}

export interface StoryPage {
  pageNumber: number;
  text: string;
  imagePrompt: string;
}

export interface GeneratedStory {
  title: string;
  pages: StoryPage[];
  summary: string;
}

export async function generateStory(request: StoryRequest): Promise<GeneratedStory> {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = createStoryPrompt(request);
  
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return parseStoryResponse(text, request);
  } catch (error) {
    console.error("Error generating story:", error);
    throw new Error("동화 생성 중 오류가 발생했습니다.");
  }
}

function createStoryPrompt(request: StoryRequest): string {
  const lengthMap = {
    short: "5-7페이지",
    medium: "8-12페이지", 
    long: "13-18페이지"
  };

  const ageMap = {
    preschool: "유치원생 (5-7세)",
    elementary: "초등학생 (7-12세)",
    middle: "중학생 (13-15세)"
  };

  return `
당신은 교육적이고 창의적인 동화 작가입니다. 다음 정보를 바탕으로 아름답고 교육적인 동화를 작성해주세요.

**기본 정보:**
- 선생님: ${request.teacherName}
- 학교: ${request.schoolName}
- 반: ${request.className}
- 학생들: ${request.studentNames.join(", ")}

**동화 설정:**
- 테마: ${request.storyTheme}
- 길이: ${lengthMap[request.storyLength]}
- 대상 연령: ${ageMap[request.targetAge]}
${request.specialRequests ? `- 특별 요청: ${request.specialRequests}` : ""}

**요구사항:**
1. 학생들의 이름을 자연스럽게 동화에 포함시켜주세요
2. 교육적이고 긍정적인 메시지를 담아주세요
3. 각 페이지마다 적절한 일러스트 프롬프트를 제공해주세요
4. 한국어로 작성해주세요
5. 다음 JSON 형식으로 응답해주세요:

{
  "title": "동화 제목",
  "summary": "동화 요약 (2-3문장)",
  "pages": [
    {
      "pageNumber": 1,
      "text": "첫 번째 페이지 텍스트",
      "imagePrompt": "일러스트 프롬프트 (영어로 작성, 아름답고 귀여운 스타일)"
    }
  ]
}

**중요한 지침:**
- 각 페이지의 텍스트는 2-3문장으로 적당한 길이로 작성해주세요
- 이미지 프롬프트는 영어로 작성하고, 아름답고 귀여운 일러스트 스타일을 명시해주세요
- 학생들의 이름을 자연스럽게 등장시켜 개인화된 경험을 제공해주세요
- 교육적 가치가 있는 내용으로 구성해주세요
`;
}

function parseStoryResponse(response: string, request: StoryRequest): GeneratedStory {
  try {
    // JSON 부분만 추출
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("응답에서 JSON을 찾을 수 없습니다.");
    }

    const parsed = JSON.parse(jsonMatch[0]);
    
    return {
      title: parsed.title,
      summary: parsed.summary,
      pages: parsed.pages.map((page: any) => ({
        pageNumber: page.pageNumber,
        text: page.text,
        imagePrompt: page.imagePrompt
      }))
    };
  } catch (error) {
    console.error("Error parsing story response:", error);
    // 기본 동화 생성
    return createDefaultStory(request);
  }
}

function createDefaultStory(request: StoryRequest): GeneratedStory {
  const studentNames = request.studentNames;
  const mainCharacter = studentNames[0] || "친구들";
  
  return {
    title: `${request.className}의 특별한 모험`,
    summary: `${mainCharacter}와 친구들이 함께하는 교육적인 모험 이야기입니다.`,
    pages: [
      {
        pageNumber: 1,
        text: `${request.schoolName} ${request.className}에는 ${studentNames.join(", ")} 같은 멋진 친구들이 있었어요.`,
        imagePrompt: "A beautiful school classroom with diverse children, cute cartoon style, warm colors"
      },
      {
        pageNumber: 2,
        text: "어느 날, 선생님이 특별한 모험을 제안하셨어요. 모두 함께 신나는 여행을 떠나게 되었답니다.",
        imagePrompt: "Children excited about an adventure, teacher pointing to a magical door, fantasy style"
      }
    ]
  };
} 