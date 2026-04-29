"use client";

import React, { useState } from "react";
import { Copy, Check, Star, Settings } from "lucide-react";
import { primitives, semantic } from "@/src/styles/tokens";
import { Button } from "@/src/components/ui/button";
import { InputField } from "@/src/components/ui/input-field";
import { Card } from "@/src/components/ui/card";

export default function DesignSystemPage() {
  const [activeTab, setActiveTab] = useState<"tokens" | "components">("tokens");

  return (
    <div className="min-h-screen bg-background-secondary p-8 font-sans text-text-default pb-20">
      <div className="mx-auto max-w-6xl space-y-8 rounded-xl bg-background-default p-10 shadow-sm border border-border-default">
        
        <header className="space-y-4 border-b border-border-default pb-8">
          <h1 className="text-4xl font-bold tracking-tight">Design System</h1>
          <p className="text-lg text-gray-500">
            Figma 디자인 토큰과 UI 컴포넌트들을 확인하고 코드를 복사할 수 있습니다.
          </p>
          
          <div className="flex gap-2 pt-4">
            <button 
              onClick={() => setActiveTab("tokens")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === "tokens" ? "bg-text-default text-background-default" : "bg-background-secondary text-text-default hover:bg-gray-200"}`}
            >
              Tokens
            </button>
            <button 
              onClick={() => setActiveTab("components")}
              className={`px-4 py-2 rounded-md font-medium transition-colors ${activeTab === "components" ? "bg-text-default text-background-default" : "bg-background-secondary text-text-default hover:bg-gray-200"}`}
            >
              Components
            </button>
          </div>
        </header>

        {activeTab === "tokens" && <TokensTab />}
        {activeTab === "components" && <ComponentsTab />}

      </div>
    </div>
  );
}

function TokensTab() {
  return (
    <div className="space-y-16 animate-in fade-in duration-300">
      
      {/* Semantic Colors */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Semantic Colors</h2>
        <div className="space-y-8">
          <div>
            <h3 className="mb-4 text-lg font-medium">Backgrounds</h3>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <ColorSwatch label="default" value={semantic.colors.background.default} className="bg-background-default border border-border-default" tailwindClass="bg-background-default" />
              <ColorSwatch label="secondary" value={semantic.colors.background.secondary} className="bg-background-secondary" tailwindClass="bg-background-secondary" />
              <ColorSwatch label="warning-secondary" value={semantic.colors.background.warning.secondary} className="bg-background-warning-secondary" tailwindClass="bg-background-warning-secondary" />
              <ColorSwatch label="warning-tertiary" value={semantic.colors.background.warning.tertiary} className="bg-background-warning-tertiary" tailwindClass="bg-background-warning-tertiary" />
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-medium">Text & Border</h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-3 rounded-lg border border-border-default p-4 bg-background-default">
                <div className="text-text-default font-medium text-lg">Text Default (text-text-default)</div>
                <div className="bg-background-warning-secondary p-4 rounded-md">
                  <div className="text-text-warning-on-secondary font-bold">Text Warning On Secondary</div>
                </div>
                <div className="bg-background-warning-tertiary p-4 rounded-md">
                  <div className="text-text-warning-on-tertiary font-bold">Text Warning On Tertiary</div>
                </div>
              </div>
              <div className="space-y-3 rounded-lg border border-border-default p-4 bg-background-default">
                <div className="border border-border-default p-3 rounded-md">Border Default</div>
                <div className="border-2 border-border-warning-default bg-background-warning-secondary p-3 rounded-md text-text-warning-on-secondary">
                  Border Warning Default
                </div>
                <div className="border-2 border-border-warning-tertiary bg-background-warning-tertiary p-3 rounded-md text-text-warning-on-tertiary">
                  Border Warning Tertiary
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primitive Colors */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Primitive Colors</h2>
        <div className="space-y-6">
          <div>
            <h3 className="mb-2 text-lg font-medium capitalize">Gray</h3>
            <div className="flex flex-wrap gap-4">
              {Object.entries(primitives.colors.gray).map(([key, val]) => <PrimitiveSwatch key={key} name={`gray-${key}`} hex={val} />)}
            </div>
          </div>
          <div>
            <h3 className="mb-2 text-lg font-medium capitalize">Amber</h3>
            <div className="flex flex-wrap gap-4">
              {Object.entries(primitives.colors.amber).map(([key, val]) => <PrimitiveSwatch key={key} name={`amber-${key}`} hex={val} />)}
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Typography</h2>
        <div className="space-y-4">
          {Object.entries(primitives.typography.fontSize).reverse().map(([key, val]) => (
            <div key={key} className="flex items-center border-b border-border-default border-opacity-30 pb-4">
              <div className="w-32 shrink-0">
                <div className="text-sm font-semibold capitalize">{key}</div>
                <div className="text-xs text-gray-500 font-mono">{val}</div>
              </div>
              <div className="truncate font-sans font-medium" style={{ fontSize: val }}>The quick brown fox jumps.</div>
            </div>
          ))}
        </div>
      </section>

      {/* Spacing & Radius */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Spacing</h2>
          <div className="space-y-3">
            {Object.entries(primitives.spacing).map(([key, val]) => (
              <div key={key} className="flex items-center gap-4">
                <div className="w-24 text-sm font-mono">spacing-{key}</div>
                <div className="text-xs text-gray-500 w-12">{val}</div>
                <div className="bg-[#bf6a02] rounded-sm opacity-50" style={{ width: val, height: '24px' }}></div>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Radius</h2>
          <div className="flex flex-wrap gap-6">
            {Object.entries(primitives.radius).map(([key, val]) => (
              <div key={key} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-background-secondary border border-border-default flex items-center justify-center shadow-sm" style={{ borderRadius: val }}>
                  <span className="text-xs font-mono">{key}</span>
                </div>
                <span className="text-xs text-gray-500">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

function ComponentsTab() {
  return (
    <div className="space-y-16 animate-in fade-in duration-300">
      
      {/* Buttons */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Button</h2>
        <p className="text-gray-500">버튼 컴포넌트는 4가지 변형(variant)과 2가지 크기(size)를 지원하며, 양옆에 아이콘을 추가할 수 있습니다.</p>
        
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <CodePreview 
            title="Primary Button"
            component={<Button variant="primary">Primary Button</Button>} 
            code={`<Button variant="primary">\n  Primary Button\n</Button>`}
          />
          <CodePreview 
            title="Neutral Button"
            component={<Button variant="neutral">Neutral Button</Button>} 
            code={`<Button variant="neutral">\n  Neutral Button\n</Button>`}
          />
          <CodePreview 
            title="Subtle Button"
            component={<Button variant="subtle">Subtle Button</Button>} 
            code={`<Button variant="subtle">\n  Subtle Button\n</Button>`}
          />
          <CodePreview 
            title="Danger Button"
            component={<Button variant="danger">Danger Button</Button>} 
            code={`<Button variant="danger">\n  Danger Button\n</Button>`}
          />
          <CodePreview 
            title="Button with Icons"
            component={<Button variant="primary" iconStart={<Star size={16} />} iconEnd={<Settings size={16} />}>Settings</Button>} 
            code={`<Button \n  variant="primary" \n  iconStart={<Star size={16} />} \n  iconEnd={<Settings size={16} />}\n>\n  Settings\n</Button>`}
          />
          <CodePreview 
            title="Small Size Button"
            component={<Button variant="neutral" size="small">Small Button</Button>} 
            code={`<Button variant="neutral" size="small">\n  Small Button\n</Button>`}
          />
        </div>
      </section>

      {/* Input Fields */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Input Field</h2>
        <p className="text-gray-500">입력 필드는 기본 상태와 에러 상태를 지원하며, 아이콘을 포함할 수 있습니다.</p>
        
        <div className="grid grid-cols-1 gap-8">
          <CodePreview 
            title="Default Input"
            component={<InputField variant="default" placeholder="이메일을 입력하세요..." className="max-w-md" />} 
            code={`<InputField \n  variant="default" \n  placeholder="이메일을 입력하세요..." \n/>`}
          />
          <CodePreview 
            title="Error Input"
            component={<InputField variant="error" placeholder="에러가 발생했습니다." className="max-w-md" defaultValue="잘못된 입력값" />} 
            code={`<InputField \n  variant="error" \n  placeholder="에러가 발생했습니다." \n  defaultValue="잘못된 입력값"\n/>`}
          />
          <CodePreview 
            title="Input with Icon"
            component={<InputField variant="default" placeholder="검색..." iconStart={<Star size={16} />} className="max-w-md" />} 
            code={`<InputField \n  variant="default" \n  placeholder="검색..." \n  iconStart={<Star size={16} />}\n/>`}
          />
        </div>
      </section>

      {/* Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight border-b border-border-default pb-2">Card</h2>
        <p className="text-gray-500">컨텐츠를 담는 카드 컴포넌트로 3가지 스타일(default, outlined, warning)을 제공합니다.</p>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <CodePreview 
            title="Default Card (Large)"
            component={
              <Card variant="default" size="large" className="w-full">
                <h3 className="text-lg font-bold mb-2">Default Card</h3>
                <p className="text-gray-500">기본적인 섀도우와 보더가 포함된 카드입니다.</p>
                <div className="mt-4"><Button variant="primary" size="small">확인</Button></div>
              </Card>
            } 
            code={`<Card variant="default" size="large">\n  <h3 className="text-lg font-bold mb-2">Default Card</h3>\n  <p className="text-gray-500">기본적인 섀도우와 보더가 포함된 카드입니다.</p>\n  <div className="mt-4">\n    <Button variant="primary" size="small">확인</Button>\n  </div>\n</Card>`}
          />
          
          <div className="space-y-8">
            <CodePreview 
              title="Outlined Card (Small)"
              component={
                <Card variant="outlined" size="small" className="w-full">
                  <h3 className="font-bold">Outlined Card</h3>
                  <p className="text-sm text-gray-500 mt-1">배경색 없이 테두리만 있는 카드</p>
                </Card>
              } 
              code={`<Card variant="outlined" size="small">\n  <h3 className="font-bold">Outlined Card</h3>\n  <p className="text-sm text-gray-500 mt-1">배경색 없이 테두리만 있는 카드</p>\n</Card>`}
            />
            <CodePreview 
              title="Warning Card (Small)"
              component={
                <Card variant="warning" size="small" className="w-full">
                  <h3 className="font-bold text-text-warning-on-tertiary">Warning Card</h3>
                  <p className="text-sm text-text-warning-on-secondary mt-1">경고나 주의를 나타낼 때 사용</p>
                </Card>
              } 
              code={`<Card variant="warning" size="small">\n  <h3 className="font-bold text-text-warning-on-tertiary">Warning Card</h3>\n  <p className="text-sm text-text-warning-on-secondary mt-1">경고나 주의를 나타낼 때 사용</p>\n</Card>`}
            />
          </div>
        </div>
      </section>

    </div>
  );
}

// Helper Components
function CodePreview({ title, component, code }: { title: string, component: React.ReactNode, code: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex flex-col border border-border-default rounded-md overflow-hidden bg-background-default shadow-sm">
      <div className="px-4 py-2 border-b border-border-default bg-background-secondary text-sm font-semibold">
        {title}
      </div>
      <div className="p-8 flex items-center justify-center min-h-[160px] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
        {component}
      </div>
      <div className="bg-[#1e1e1e] p-4 relative border-t border-border-default">
        <button 
          onClick={handleCopy} 
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          title="Copy code"
        >
          {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
        </button>
        <pre className="text-sm font-mono text-gray-300 overflow-x-auto p-2 pr-10">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}

function ColorSwatch({ label, value, className, tailwindClass }: { label: string, value: string, className: string, tailwindClass: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`h-24 w-full rounded-md shadow-sm ${className}`} />
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-gray-500 uppercase">{value}</div>
        <div className="text-xs font-mono text-text-warning-on-tertiary mt-1 break-all bg-background-secondary p-1 rounded">
          {tailwindClass}
        </div>
      </div>
    </div>
  );
}

function PrimitiveSwatch({ name, hex }: { name: string, hex: string }) {
  return (
    <div className="flex items-center gap-3 border border-border-default rounded-md p-2 bg-background-default w-48">
      <div className="h-8 w-8 rounded shadow-inner border border-black/10" style={{ backgroundColor: hex }} />
      <div className="flex flex-col">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-gray-500 uppercase">{hex}</span>
      </div>
    </div>
  );
}
