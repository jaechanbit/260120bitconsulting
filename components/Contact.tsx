import React, { useState } from 'react';
import { Send, Phone, MapPin, Mail, Loader2, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = "이름을 입력해주세요.";
    if (!formData.email.trim()) {
      newErrors.email = "이메일을 입력해주세요.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "유효한 이메일 주소를 입력해주세요.";
    }
    if (!formData.message.trim()) newErrors.message = "문의 내용을 입력해주세요.";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof FormData]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call and LocalStorage logic
    setTimeout(() => {
      // 1. Get existing data
      const existingData = JSON.parse(localStorage.getItem('inquiries') || '[]');
      // 2. Add new inquiry with timestamp
      const newInquiry = {
        id: Date.now(),
        ...formData,
        date: new Date().toISOString()
      };
      // 3. Save back to LocalStorage
      localStorage.setItem('inquiries', JSON.stringify([...existingData, newInquiry]));

      // 4. Success State
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-50"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">상담 문의</h2>
            <p className="text-slate-600 mb-10 leading-relaxed">
              교육 과정에 대해 궁금한 점이 있으신가요? <br />
              아래 양식을 작성해 주시면 24시간 이내에 담당자가 친절하게 안내해 드립니다.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-lg text-amber-600">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">전화 문의</h4>
                  <p className="text-slate-500">02-1234-5678</p>
                  <p className="text-slate-400 text-xs mt-1">평일 09:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-lg text-amber-600">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">이메일</h4>
                  <p className="text-slate-500">contact@bitedu.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-lg text-amber-600">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">오시는 길</h4>
                  <p className="text-slate-500">서울시 강남구 테헤란로 123, 비트빌딩 5층</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-stone-100">
            {isSuccess ? (
               <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="text-green-600 w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">문의가 접수되었습니다!</h3>
                <p className="text-slate-500">빠른 시일 내에 연락드리겠습니다.</p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-amber-600 font-semibold hover:text-amber-700 hover:underline"
                >
                  다른 문의 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700">이름</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="홍길동"
                      className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-amber-500 focus:ring-amber-200'} focus:outline-none focus:ring-4 transition-all bg-slate-50`}
                    />
                    {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-slate-700">이메일</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-amber-500 focus:ring-amber-200'} focus:outline-none focus:ring-4 transition-all bg-slate-50`}
                    />
                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-700">문의 내용</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="관심있는 과정이나 궁금한 사항을 자유롭게 적어주세요."
                    className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-amber-500 focus:ring-amber-200'} focus:outline-none focus:ring-4 transition-all bg-slate-50 resize-none`}
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs">{errors.message}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" /> 처리중...
                      </>
                    ) : (
                      <>
                        <Send size={18} /> 문의 보내기
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-4">
                    보내주신 정보는 상담 목적으로만 사용되며, 안전하게 보호됩니다.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;