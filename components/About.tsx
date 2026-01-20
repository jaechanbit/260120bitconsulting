import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Users className="text-amber-600" size={32} />,
      title: "전문가 멘토링",
      description: "현업 10년차 이상의 개발자들이 직접 지도하며 실무 노하우를 전수합니다."
    },
    {
      icon: <Target className="text-blue-600" size={32} />,
      title: "실무 중심 교육",
      description: "이론에 그치지 않고 실제 프로젝트를 수행하며 문제 해결 능력을 기릅니다."
    },
    {
      icon: <Heart className="text-rose-500" size={32} />,
      title: "따뜻한 케어",
      description: "단순 지식 전달을 넘어 수료 후 취업까지 세심하게 관리합니다."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-amber-600 font-bold uppercase tracking-wider mb-2">About Us</h4>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                사람을 향하는 기술,<br />
                <span className="text-slate-500">비트교육컨설팅이 함께합니다.</span>
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                우리는 기술 교육의 격차를 줄이고, 누구나 개발자로서의 꿈을 펼칠 수 있는 세상을 만듭니다. 
                비트교육컨설팅은 단순한 코딩 교육을 넘어, 
                <strong className="text-slate-900"> 소통하고 협업하는 IT 전문가</strong>를 양성하는 데 목표를 둡니다.
              </p>

              <div className="grid gap-6">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex gap-4 items-start p-4 rounded-xl hover:bg-stone-50 transition-colors">
                    <div className="bg-white p-3 rounded-lg shadow-sm border border-stone-100 shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg mb-1">{feature.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Image Content */}
          <div className="lg:w-1/2 w-full">
             <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-100 rounded-full blur-3xl opacity-60"></div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
              
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/800/1000?image=2" 
                  alt="Team Meeting" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-medium text-lg">"함께 성장하는 즐거움"</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;