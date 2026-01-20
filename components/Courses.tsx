import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Monitor, Cpu, PenTool, Database, Award, BookOpen } from 'lucide-react';

interface CourseProps {
  title: string;
  desc: string;
  icon: React.ReactNode;
  tags: string[];
}

const CourseCard: React.FC<CourseProps> = ({ title, desc, icon, tags }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
  >
    <div className="mb-4 p-3 bg-stone-50 w-fit rounded-xl text-amber-600">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
    <p className="text-slate-500 text-sm mb-6 flex-grow leading-relaxed">{desc}</p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {tags.map(tag => (
        <span key={tag} className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-600 rounded-md">
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

const Courses: React.FC = () => {
  const generalCourses = [
    {
      title: "AI 활용 교육",
      desc: "ChatGPT, Midjourney 등 최신 생성형 AI 도구를 활용하여 업무 효율성을 극대화하는 실무 과정입니다.",
      icon: <Cpu size={24} />,
      tags: ["ChatGPT", "프롬프트 엔지니어링", "생산성"]
    },
    {
      title: "맞춤형 AI 교육",
      desc: "기업 및 개인의 니즈에 맞춰 커리큘럼을 설계하고, 비즈니스 데이터를 분석하여 인사이트를 도출합니다.",
      icon: <Database size={24} />,
      tags: ["데이터분석", "Python", "비즈니스 인사이트"]
    },
    {
      title: "공공기관 프로그램",
      desc: "공공기관 임직원을 위한 디지털 리터러시 함양 및 4차 산업혁명 핵심 기술 이해 과정입니다.",
      icon: <BookOpen size={24} />,
      tags: ["디지털 역량", "공공행정", "스마트워크"]
    }
  ];

  const govCourses = [
    {
      title: "컴퓨터활용 1급",
      desc: "취업 필수 자격증인 컴활 1급 실기/필기 완벽 대비반. 높은 합격률을 자랑합니다.",
      icon: <Monitor size={24} />,
      tags: ["자격증", "취업스펙", "OA"]
    },
    {
      title: "ITQ 마스터",
      desc: "한글, 엑셀, 파워포인트 등 사무 행정의 기초를 다지고 국가공인 자격증을 취득합니다.",
      icon: <Award size={24} />,
      tags: ["사무자동화", "기초", "단기완성"]
    },
    {
      title: "디자인 과정",
      desc: "Photoshop, Illustrator를 활용한 시각 디자인 기초부터 웹 디자인 실무 포트폴리오까지.",
      icon: <PenTool size={24} />,
      tags: ["UI/UX", "포토샵", "일러스트레이터"]
    }
  ];

  return (
    <section id="courses" className="py-24 bg-stone-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">교육 과정 안내</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            비트교육컨설팅만의 차별화된 커리큘럼을 만나보세요. <br />
            기초부터 심화까지, 목표에 맞는 최적의 로드맵을 제시합니다.
          </p>
        </div>

        {/* General Courses */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-8 bg-amber-500 rounded-full"></span>
            <h3 className="text-2xl font-bold text-slate-800">일반 전문 과정</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {generalCourses.map((course, idx) => (
              <CourseCard key={idx} {...course} />
            ))}
          </div>
        </div>

        {/* Gov Funded Courses */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-8 bg-blue-600 rounded-full"></span>
            <h3 className="text-2xl font-bold text-slate-800">국비 지원 과정</h3>
            <span className="text-xs font-semibold text-white bg-blue-600 px-2 py-1 rounded ml-2">수강료 최대 100% 지원</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {govCourses.map((course, idx) => (
              <CourseCard key={idx} {...course} />
            ))}
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 border border-stone-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-green-100 text-green-700 rounded-full">
              <CheckCircle2 size={32} />
            </div>
            <div>
              <h4 className="font-bold text-lg text-slate-900">어떤 과정이 맞을지 고민되시나요?</h4>
              <p className="text-slate-500">전문 상담사가 1:1로 맞춤형 과정을 추천해 드립니다.</p>
            </div>
          </div>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            무료 상담 받기
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;