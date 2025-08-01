"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Download, Eye, ArrowLeft, ArrowRight, Sparkles, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

// 임시 데이터 (실제로는 props나 상태로 받아야 함)
const mockStory = {
  title: "우리 반의 특별한 모험",
  summary: "친구들과 함께하는 신나는 모험 이야기입니다.",
  pages: [
    {
      pageNumber: 1,
      text: "○○초등학교 1학년 3반에는 김철수, 이영희, 박민수 같은 멋진 친구들이 있었어요.",
      imagePrompt: "A beautiful school classroom with diverse children, cute cartoon style, warm colors"
    },
    {
      pageNumber: 2,
      text: "어느 날, 선생님이 특별한 모험을 제안하셨어요. 모두 함께 신나는 여행을 떠나게 되었답니다.",
      imagePrompt: "Children excited about an adventure, teacher pointing to a magical door, fantasy style"
    },
    {
      pageNumber: 3,
      text: "마법의 문을 열고 들어가니, 신비로운 숲이 펼쳐져 있었어요. 나무들은 말을 할 수 있었고, 동물들은 친구가 되어주었답니다.",
      imagePrompt: "Magical forest with talking trees and friendly animals, children exploring, fantasy illustration"
    }
  ]
};

export default function PreviewStorybook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [showImages, setShowImages] = useState(false);

  const nextPage = () => {
    if (currentPage < mockStory.pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <Link href="/teacher/create">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                뒤로가기
              </Button>
            </Link>
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              동화책 미리보기
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              onClick={() => setShowImages(!showImages)}
              className="flex items-center space-x-2"
            >
              <ImageIcon className="w-4 h-4" />
              <span>{showImages ? "텍스트만" : "이미지 포함"}</span>
            </Button>
            <Button className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700">
              <Download className="w-4 h-4 mr-2" />
              PDF 다운로드
            </Button>
          </div>
        </div>

        {/* Story Info */}
        <Card className="storybook-card mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              <span>{mockStory.title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{mockStory.summary}</p>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>총 {mockStory.pages.length}페이지</span>
              <span>현재 {currentPage + 1}페이지</span>
            </div>
          </CardContent>
        </Card>

        {/* Story Viewer */}
        <div className="flex justify-center">
          <Card className="storybook-card w-full max-w-4xl">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Image Section */}
                {showImages && (
                  <div className="lg:w-1/2">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                      <div className="text-center">
                        <ImageIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-500 text-sm">
                          AI가 생성한 이미지가<br />
                          여기에 표시됩니다
                        </p>
                        <p className="text-xs text-gray-400 mt-2">
                          프롬프트: {mockStory.pages[currentPage].imagePrompt}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Text Section */}
                <div className={`${showImages ? 'lg:w-1/2' : 'w-full'}`}>
                  <div className="bg-white rounded-lg p-6 shadow-sm border">
                    <div className="text-center mb-6">
                      <span className="text-sm text-gray-500">페이지 {currentPage + 1}</span>
                    </div>
                    <div className="text-lg leading-relaxed text-gray-800 min-h-[200px] flex items-center justify-center">
                      {mockStory.pages[currentPage].text}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center mt-8">
                <Button
                  variant="outline"
                  onClick={prevPage}
                  disabled={currentPage === 0}
                  className="flex items-center space-x-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>이전</span>
                </Button>

                <div className="flex space-x-2">
                  {mockStory.pages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentPage(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentPage
                          ? "bg-blue-600"
                          : "bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>

                <Button
                  variant="outline"
                  onClick={nextPage}
                  disabled={currentPage === mockStory.pages.length - 1}
                  className="flex items-center space-x-2"
                >
                  <span>다음</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mt-8">
          <Button variant="outline" size="lg">
            <Eye className="w-5 h-5 mr-2" />
            전체 미리보기
          </Button>
          <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600">
            <Download className="w-5 h-5 mr-2" />
            PDF 다운로드
          </Button>
          <Button size="lg" className="bg-gradient-to-r from-green-500 to-blue-600">
            <BookOpen className="w-5 h-5 mr-2" />
            실물책 주문
          </Button>
        </div>
      </div>
    </div>
  );
} 