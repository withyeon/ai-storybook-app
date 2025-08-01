import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Sparkles, Users, Download, Truck, Star, Heart, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                동화책 마법사
              </span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">
                기능
              </Link>
              <Link href="#pricing" className="text-gray-600 hover:text-blue-600 transition-colors">
                가격
              </Link>
              <Link href="#examples" className="text-gray-600 hover:text-blue-600 transition-colors">
                예시
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/teacher/login">
                <Button variant="outline" size="sm">
                  로그인
                </Button>
              </Link>
              <Link href="/teacher/create">
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  시작하기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI로 만드는 맞춤형 동화책</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              우리 반 아이들을 위한
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                특별한 동화책
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              AI가 선생님의 아이디어를 멋진 동화로 만들어드려요. 
              학생들의 이름과 이야기가 담긴 개인화된 동화책을 만들어보세요!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/teacher/create">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-lg px-8 py-4">
                  <Sparkles className="w-5 h-5 mr-2" />
                  동화책 만들기
                </Button>
              </Link>
              <Link href="#examples">
                <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                  <BookOpen className="w-5 h-5 mr-2" />
                  예시 보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-bounce">
          <div className="w-16 h-16 bg-yellow-400 rounded-full opacity-20"></div>
        </div>
        <div className="absolute top-40 right-20 animate-pulse">
          <div className="w-12 h-12 bg-pink-400 rounded-full opacity-20"></div>
        </div>
        <div className="absolute bottom-20 left-1/4 animate-bounce delay-1000">
          <div className="w-8 h-8 bg-blue-400 rounded-full opacity-20"></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              선생님만을 위한 특별한 기능들
            </h2>
            <p className="text-xl text-gray-600">
              AI 기술로 쉽고 빠르게 완성도 높은 동화책을 만들어보세요
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="storybook-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">AI 동화 생성</h3>
              <p className="text-gray-600">
                학생들의 이름과 특성을 반영한 개인화된 동화를 AI가 자동으로 생성해드려요
              </p>
            </div>
            
            <div className="storybook-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">아름다운 일러스트</h3>
              <p className="text-gray-600">
                동화 내용에 맞는 아름답고 귀여운 일러스트를 AI가 자동으로 생성해요
              </p>
            </div>
            
            <div className="storybook-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Download className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">PDF 다운로드</h3>
              <p className="text-gray-600">
                완성된 동화책을 고품질 PDF로 다운로드하여 언제든 사용할 수 있어요
              </p>
            </div>
            
            <div className="storybook-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">실물책 배송</h3>
              <p className="text-gray-600">
                아름다운 실물 동화책으로 제작하여 학교로 직접 배송해드려요
              </p>
            </div>
            
            <div className="storybook-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">반 전체 맞춤</h3>
              <p className="text-gray-600">
                반 전체 학생들의 이름을 포함한 특별한 동화책을 만들어드려요
              </p>
            </div>
            
            <div className="storybook-card p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">교육용 특화</h3>
              <p className="text-gray-600">
                교육 목적에 맞는 내용과 메시지를 담은 동화를 생성해드려요
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              합리적인 가격으로 시작하세요
            </h2>
            <p className="text-xl text-gray-600">
              선생님들을 위한 특별한 할인 혜택을 제공합니다
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="storybook-card p-8 relative">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">기본</h3>
                <div className="text-4xl font-bold text-blue-600 mb-4">
                  ₩15,000
                </div>
                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    AI 동화 생성 (1권)
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    AI 일러스트 생성
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    PDF 다운로드
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    기본 편집 기능
                  </li>
                </ul>
                <Link href="/teacher/create">
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600">
                    시작하기
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="storybook-card p-8 relative border-2 border-blue-500 transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  인기
                </span>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">프리미엄</h3>
                <div className="text-4xl font-bold text-blue-600 mb-4">
                  ₩35,000
                </div>
                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    AI 동화 생성 (3권)
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    고품질 AI 일러스트
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    PDF + 실물책 배송
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    고급 편집 기능
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    반 전체 맞춤 설정
                  </li>
                </ul>
                <Link href="/teacher/create">
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600">
                    선택하기
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="storybook-card p-8 relative">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">엔터프라이즈</h3>
                <div className="text-4xl font-bold text-blue-600 mb-4">
                  ₩80,000
                </div>
                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    무제한 동화 생성
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    최고품질 일러스트
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    실물책 무료 배송
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    모든 편집 기능
                  </li>
                  <li className="flex items-center">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    우선 고객 지원
                  </li>
                </ul>
                <Link href="/teacher/create">
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600">
                    문의하기
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">동화책 마법사</span>
              </div>
              <p className="text-gray-400">
                선생님들을 위한 AI 동화책 제작 플랫폼
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">서비스</h4>
              <ul className="space-y-2 text-gray-400">
                <li>AI 동화 생성</li>
                <li>일러스트 생성</li>
                <li>PDF 다운로드</li>
                <li>실물책 배송</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">고객지원</h4>
              <ul className="space-y-2 text-gray-400">
                <li>도움말</li>
                <li>문의하기</li>
                <li>자주묻는질문</li>
                <li>이용약관</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">연락처</h4>
              <ul className="space-y-2 text-gray-400">
                <li>이메일: support@storybook.ai</li>
                <li>전화: 02-1234-5678</li>
                <li>운영시간: 평일 9AM-6PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 동화책 마법사. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
