import React, { useState, useRef } from 'react';
import Papa from 'papaparse';
import { Upload, ClipboardList, X, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface DataInputProps {
  onDataUpdate: (names: string[]) => void;
  initialNames: string[];
}

export default function DataInput({ onDataUpdate, initialNames }: DataInputProps) {
  const [inputText, setInputText] = useState(initialNames.join('\n'));
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setInputText(text);
    const names = text.split('\n').map(n => n.trim()).filter(n => n !== '');
    onDataUpdate(names);
  };

  const processFile = (file: File) => {
    if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
      alert('请上传 CSV 文件');
      return;
    }

    Papa.parse(file, {
      complete: (results) => {
        const names: string[] = [];
        results.data.forEach((row: any) => {
          if (Array.isArray(row)) {
            row.forEach(cell => {
              if (typeof cell === 'string' && cell.trim()) {
                names.push(cell.trim());
              }
            });
          } else if (typeof row === 'object' && row !== null) {
            Object.values(row).forEach(val => {
              if (typeof val === 'string' && val.trim()) {
                names.push(val.trim());
              }
            });
          }
        });
        
        const uniqueNames = Array.from(new Set(names));
        setInputText(uniqueNames.join('\n'));
        onDataUpdate(uniqueNames);
      },
      header: false,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Text Input Area */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <ClipboardList className="w-4 h-4" />
            贴上姓名名单 (每行一个)
          </label>
          <textarea
            value={inputText}
            onChange={handleTextChange}
            placeholder="例如：&#10;张三&#10;李四&#10;王五"
            className="flex-1 min-h-[300px] p-4 rounded-xl border border-slate-200 bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none font-sans text-slate-600"
          />
          <div className="text-xs text-slate-400 text-right">
            已输入 {initialNames.length} 人
          </div>
        </div>

        {/* File Upload Area */}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
            <Upload className="w-4 h-4" />
            上传 CSV 文件
          </label>
          <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              "flex-1 min-h-[300px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 transition-all cursor-pointer group",
              isDragging 
                ? "border-indigo-500 bg-indigo-50/50" 
                : "border-slate-200 hover:border-indigo-400 hover:bg-slate-50"
            )}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".csv"
              className="hidden"
            />
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8" />
            </div>
            <p className="text-slate-600 font-medium text-center">
              点击或拖拽 CSV 文件到此处
            </p>
            <p className="text-slate-400 text-sm mt-2 text-center">
              支持单列或多列名单，系统将自动提取所有姓名
            </p>
          </div>
        </div>
      </div>

      {initialNames.length > 0 && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
          <span className="text-emerald-700 text-sm font-medium">
            名单已就绪！您可以开始进行抽奖或分组了。
          </span>
        </div>
      )}
    </div>
  );
}
