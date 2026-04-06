import React, { useState } from 'react';
import { Users, Trophy, Settings, LayoutGrid, Github, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import DataInput from './components/DataInput';
import LuckyDraw from './components/LuckyDraw';
import AutoGrouping from './components/AutoGrouping';
import { cn } from '@/src/lib/utils';

type Tab = 'input' | 'draw' | 'group';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('input');
  const [names, setNames] = useState<string[]>([]);

  const tabs = [
    { id: 'input', label: '名单管理', icon: Users },
    { id: 'draw', label: '奖品抽签', icon: Trophy },
    { id: 'group', label: '自动分组', icon: LayoutGrid },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <Sparkles className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-black tracking-tight text-slate-800">
                HR <span className="text-indigo-600">Pro</span> Tool
              </h1>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2",
                    activeTab === tab.id
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">当前名单</span>
                <span className="text-sm font-black text-indigo-600">{names.length} 人</span>
              </div>
              <div className="w-px h-6 bg-slate-200" />
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-2 mb-8 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={cn(
                "flex-1 py-2 rounded-lg text-xs font-bold transition-all flex flex-col items-center gap-1",
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-md"
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden min-h-[600px]">
          <div className="p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === 'input' && (
                  <div className="space-y-8">
                    <div className="max-w-2xl">
                      <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">
                        名单来源
                      </h2>
                      <p className="text-slate-500 font-medium">
                        请上传 CSV 文件或直接贴上姓名名单。系统将自动去重并准备好后续操作。
                      </p>
                    </div>
                    <DataInput onDataUpdate={setNames} initialNames={names} />
                  </div>
                )}

                {activeTab === 'draw' && (
                  <div className="space-y-8">
                    <div className="max-w-2xl">
                      <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">
                        奖品抽签
                      </h2>
                      <p className="text-slate-500 font-medium">
                        点击开始按钮，系统将从名单中随机抽取一名幸运儿。
                      </p>
                    </div>
                    {names.length > 0 ? (
                      <LuckyDraw names={names} />
                    ) : (
                      <div className="min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                        <Users className="w-12 h-12 text-slate-300 mb-4" />
                        <p className="text-slate-500 font-medium">请先在“名单管理”中输入姓名</p>
                        <button 
                          onClick={() => setActiveTab('input')}
                          className="mt-4 text-indigo-600 font-bold hover:underline"
                        >
                          去输入名单 →
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'group' && (
                  <div className="space-y-8">
                    <div className="max-w-2xl">
                      <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">
                        自动分组
                      </h2>
                      <p className="text-slate-500 font-medium">
                        设定每组人数，系统将为您随机分配成员并可视化显示结果。
                      </p>
                    </div>
                    {names.length > 0 ? (
                      <AutoGrouping names={names} />
                    ) : (
                      <div className="min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                        <Users className="w-12 h-12 text-slate-300 mb-4" />
                        <p className="text-slate-500 font-medium">请先在“名单管理”中输入姓名</p>
                        <button 
                          onClick={() => setActiveTab('input')}
                          className="mt-4 text-indigo-600 font-bold hover:underline"
                        >
                          去输入名单 →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-bold tracking-tight">HR Pro Tool © 2026</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-sm font-semibold text-slate-400 hover:text-indigo-600 transition-colors">使用教程</a>
            <a href="#" className="text-sm font-semibold text-slate-400 hover:text-indigo-600 transition-colors">隐私政策</a>
            <a href="#" className="text-sm font-semibold text-slate-400 hover:text-indigo-600 transition-colors">联系支持</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
