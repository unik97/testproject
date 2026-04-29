"use client";

import React, { useState } from "react";
import { Button } from "@/src/components/ui/button";
import { InputField } from "@/src/components/ui/input-field";
import { Textarea } from "@/src/components/ui/textarea";
import { submitInquiry } from "@/src/lib/api/inquiries";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // 필수 항목이 모두 채워졌는지 확인 (공백 제거 후 체크)
  const isFormValid = name.trim().length > 0 && message.trim().length > 0 && email.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid || isSubmitting) return;
    
    setIsSubmitting(true);
    setErrorMsg("");
    
    try {
      await submitInquiry({ name, email, message });
      alert("문의가 접수되었습니다. 감사합니다!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err: any) {
      setErrorMsg("오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-default flex flex-col pt-16">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        
        {/* Contact Section 컨테이너 */}
        <section className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-16 py-12 md:py-24">
          
          {/* Section Header (좌측/상단) */}
          <div className="flex-1 space-y-4 max-w-xl">
            <span className="text-text-default font-semibold tracking-wide uppercase text-sm">
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-text-default tracking-tight">
              교육 문의 & 협업
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed pt-2">
              기업 출강, 온라인 강의 협업, 또는 디자인 관련 문의가 있으시면 이메일로 편하게 연락주세요.
            </p>
          </div>

          {/* Contact Form (우측/하단) */}
          <div className="flex-1 w-full max-w-xl bg-background-secondary p-8 md:p-10 rounded-[var(--radius-xl)] border border-border-default shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Error Message */}
              {errorMsg && (
                <div className="p-3 bg-background-warning-tertiary border border-border-warning-default text-text-warning-on-tertiary text-sm rounded-md">
                  {errorMsg}
                </div>
              )}
              
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-text-default">
                  이름 <span className="text-red-500">*</span>
                </label>
                <InputField 
                  id="name"
                  placeholder="홍길동"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  pattern="[가-힣\s]+"
                  title="한글만 입력 가능합니다."
                  disabled={isSubmitting}
                />
                <p className="text-xs text-gray-400">※ 한글로 입력해 주세요.</p>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-text-default">
                  이메일 <span className="text-red-500">*</span>
                </label>
                <InputField 
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                />
              </div>

              {/* Message Field */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-text-default">
                  문의 내용 <span className="text-red-500">*</span>
                </label>
                <Textarea 
                  id="message"
                  placeholder="문의하실 내용을 상세히 적어주세요."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-h-[160px] resize-y"
                  disabled={isSubmitting}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full h-12 text-lg disabled:opacity-50"
                  disabled={!isFormValid || isSubmitting}
                >
                  {isSubmitting ? "제출 중..." : "문의 제출하기"}
                </Button>
              </div>
              
            </form>
          </div>
          
        </section>
      </div>
    </div>
  );
}
