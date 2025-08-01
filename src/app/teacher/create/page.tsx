"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Sparkles, Users, Wand2, ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { GeneratedStory } from "@/lib/gemini";

export default function CreateStorybook() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState<GeneratedStory | null>(null);
  const [formData, setFormData] = useState({
    teacherName: "",
    schoolName: "",
    className: "",
    studentNames: "",
    storyTheme: "",
    storyLength: "medium",
    targetAge: "elementary",
    specialRequests: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const progress = (step / 4) * 100;

  const generateStory = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/story/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      
      if (data.success) {
        setGeneratedStory(data.story);
        // 성공 후 다음 단계로 이동하거나 결과 페이지로 이동
      } else {
        alert("동화 생성에 실패했습니다: " + data.error);
      }
    } catch (error) {
      console.error("Error generating story:", error);
      alert("동화 생성 중 오류가 발생했습니다.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              동화책 만들기
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            AI가 선생님의 아이디어를 멋진 동화로 만들어드려요
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">진행률</span>
            <span className="text-sm font-medium text-blue-600">{step}/4</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Step Indicator */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3, 4].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`flex items-center space-x-2 ${
                step >= stepNumber ? "text-blue-600" : "text-gray-400"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step >= stepNumber
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {step > stepNumber ? <CheckCircle className="w-5 h-5" /> : stepNumber}
              </div>
              <span className="hidden sm:block text-sm font-medium">
                {stepNumber === 1 && "기본 정보"}
                {stepNumber === 2 && "학생 정보"}
                {stepNumber === 3 && "동화 설정"}
                {stepNumber === 4 && "최종 확인"}
              </span>
            </div>
          ))}
        </div>

        {/* Step Content */}
        <Card className="storybook-card">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Wand2 className="w-6 h-6 text-blue-600" />
              <span>
                {step === 1 && "선생님 정보 입력"}
                {step === 2 && "학생 정보 입력"}
                {step === 3 && "동화 설정"}
                {step === 4 && "최종 확인"}
              </span>
            </CardTitle>
            <CardDescription>
              {step === 1 && "동화책 제작을 위한 기본 정보를 입력해주세요"}
              {step === 2 && "동화에 등장할 학생들의 정보를 입력해주세요"}
              {step === 3 && "동화의 테마와 스타일을 설정해주세요"}
              {step === 4 && "입력한 정보를 확인하고 동화책을 생성해주세요"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Basic Information */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="teacherName">선생님 성함</Label>
                  <Input
                    id="teacherName"
                    value={formData.teacherName}
                    onChange={(e) => handleInputChange("teacherName", e.target.value)}
                    placeholder="홍길동"
                    className="storybook-input"
                  />
                </div>
                <div>
                  <Label htmlFor="schoolName">학교명</Label>
                  <Input
                    id="schoolName"
                    value={formData.schoolName}
                    onChange={(e) => handleInputChange("schoolName", e.target.value)}
                    placeholder="○○초등학교"
                    className="storybook-input"
                  />
                </div>
                <div>
                  <Label htmlFor="className">반</Label>
                  <Input
                    id="className"
                    value={formData.className}
                    onChange={(e) => handleInputChange("className", e.target.value)}
                    placeholder="1학년 3반"
                    className="storybook-input"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Student Information */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="studentNames">학생 이름들</Label>
                  <Textarea
                    id="studentNames"
                    value={formData.studentNames}
                    onChange={(e) => handleInputChange("studentNames", e.target.value)}
                    placeholder="김철수, 이영희, 박민수, 정수진, 최동욱..."
                    className="storybook-textarea"
                    rows={4}
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    쉼표(,)로 구분하여 학생들의 이름을 입력해주세요
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <Users className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">팁</h4>
                      <p className="text-sm text-blue-700 mt-1">
                        학생들의 이름을 동화에 자연스럽게 포함시켜 개인화된 동화책을 만들어드려요.
                        특별히 강조하고 싶은 학생이 있다면 별도로 메모해주세요.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Story Settings */}
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="storyTheme">동화 테마</Label>
                  <Input
                    id="storyTheme"
                    value={formData.storyTheme}
                    onChange={(e) => handleInputChange("storyTheme", e.target.value)}
                    placeholder="우정, 용기, 협력, 환경보호, 꿈과 희망..."
                    className="storybook-input"
                  />
                </div>
                <div>
                  <Label htmlFor="storyLength">동화 길이</Label>
                  <Select value={formData.storyLength} onValueChange={(value) => handleInputChange("storyLength", value)}>
                    <SelectTrigger className="storybook-input">
                      <SelectValue placeholder="동화 길이를 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">짧은 동화 (5-10분 읽기)</SelectItem>
                      <SelectItem value="medium">보통 길이 (10-15분 읽기)</SelectItem>
                      <SelectItem value="long">긴 동화 (15-20분 읽기)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="targetAge">대상 연령</Label>
                  <Select value={formData.targetAge} onValueChange={(value) => handleInputChange("targetAge", value)}>
                    <SelectTrigger className="storybook-input">
                      <SelectValue placeholder="대상 연령을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="preschool">유치원 (5-7세)</SelectItem>
                      <SelectItem value="elementary">초등학교 (7-12세)</SelectItem>
                      <SelectItem value="middle">중학교 (13-15세)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="specialRequests">특별 요청사항</Label>
                  <Textarea
                    id="specialRequests"
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                    placeholder="특별히 포함하고 싶은 내용이나 메시지가 있다면 자유롭게 작성해주세요..."
                    className="storybook-textarea"
                    rows={3}
                  />
                </div>
              </div>
            )}

            {/* Step 4: Final Confirmation */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-green-800">모든 정보가 입력되었습니다!</span>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">기본 정보</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">선생님:</span> {formData.teacherName}</p>
                      <p><span className="font-medium">학교:</span> {formData.schoolName}</p>
                      <p><span className="font-medium">반:</span> {formData.className}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">동화 설정</h4>
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">테마:</span> {formData.storyTheme}</p>
                      <p><span className="font-medium">길이:</span> {formData.storyLength === 'short' ? '짧은 동화' : formData.storyLength === 'medium' ? '보통 길이' : '긴 동화'}</p>
                      <p><span className="font-medium">대상:</span> {formData.targetAge === 'preschool' ? '유치원' : formData.targetAge === 'elementary' ? '초등학교' : '중학교'}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">학생 정보</h4>
                  <p className="text-sm text-gray-600">{formData.studentNames}</p>
                </div>
                
                {formData.specialRequests && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">특별 요청사항</h4>
                    <p className="text-sm text-gray-600">{formData.specialRequests}</p>
                  </div>
                )}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={step === 1}
                className="flex items-center space-x-2"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                <span>이전</span>
              </Button>
              
              {step < 4 ? (
                <Button
                  onClick={nextStep}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 flex items-center space-x-2"
                >
                  <span>다음</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                             ) : (
                 <Button
                   onClick={generateStory}
                   disabled={isGenerating}
                   className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 flex items-center space-x-2"
                 >
                   {isGenerating ? (
                     <>
                       <Loader2 className="w-4 h-4 animate-spin" />
                       <span>생성 중...</span>
                     </>
                   ) : (
                     <>
                       <Sparkles className="w-4 h-4" />
                       <span>동화책 생성하기</span>
                     </>
                   )}
                 </Button>
               )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 