import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, LayoutGrid, RefreshCw, Download } from 'lucide-react';
import Papa from 'papaparse';
import { cn } from '@/src/lib/utils';

interface AutoGroupingProps {
  names: string[];
}

export default function AutoGrouping({ names }: AutoGroupingProps) {
  const [groupSize, setGroupSize] = useState(3);
  const [groups, setGroups] = useState<string[][]>([]);

  const handleGroup = () => {
    if (names.length === 0) return;
    
    const shuffled = [...names].sort(() => Math.random() - 0.5);
    const result: string[][] = [];
    
    for (let i = 0; i < shuffled.length; i += groupSize) {
      result.push(shuffled.slice(i, i + groupSize));
    }
    
    setGroups(result);
  };

  const handleDownloadCSV = () => {
    if (groups.length === 0) return;

    // Flatten groups for CSV: Group Name, Member Name
    const csvData = groups.flatMap((group, idx) => 
      group.map(member => ({
        '组别': `第 ${idx + 1} 组`,
        '姓名': member
      }))
    );

    const csv = Papa.unparse(csvData);
    const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `分组结果_${new Date().toLocaleDateString()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const colors = [
    'bg-indigo-50 border-indigo-200 text-indigo-700',
    'bg-emerald-50 border-emerald-200 text-emerald-700',
    'bg-amber-50 border-amber-200 text-amber-700',
    'bg-rose-50 border-rose-200 text-rose-700',
    'bg-sky-50 border-sky-200 text-sky-700',
    'bg-purple-50 border-purple-200 text-purple-700',
    'bg-orange-50 border-orange-200 text-orange-700',
    'bg-teal-50 border-teal-200 text-teal-700',
  ];

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700 block">
              每组人数
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min="2"
                max="20"
                value={groupSize}
                onChange={(e) => setGroupSize(parseInt(e.target.value))}
                className="w-48 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="w-12 text-center font-bold text-indigo-600 bg-white border border-indigo-100 rounded-md py-1">
                {groupSize}
              </span>
            </div>
          </div>
          <div className="h-10 w-px bg-slate-200 hidden sm:block" />
          <div className="text-sm text-slate-500">
            总人数: <span className="font-bold text-slate-700">{names.length}</span>
            <span className="mx-2">|</span>
            预计组数: <span className="font-bold text-slate-700">{Math.ceil(names.length / groupSize)}</span>
          </div>
        </div>

        <div className="flex gap-3">
          {groups.length > 0 && (
            <button
              onClick={handleDownloadCSV}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 active:scale-95 transition-all shadow-sm"
            >
              <Download className="w-5 h-5" />
              下载 CSV
            </button>
          )}
          <button
            onClick={handleGroup}
            disabled={names.length === 0}
            className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className="w-5 h-5" />
            重新分组
          </button>
        </div>
      </div>

      {/* Visualization Area */}
      {groups.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {groups.map((group, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={cn(
                "rounded-2xl border p-5 shadow-sm hover:shadow-md transition-shadow",
                colors[idx % colors.length]
              )}
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-black text-lg uppercase tracking-wider opacity-80">
                  第 {idx + 1} 组
                </h4>
                <div className="bg-white/50 px-2 py-0.5 rounded text-xs font-bold">
                  {group.length} 人
                </div>
              </div>
              <ul className="space-y-2">
                {group.map((member, mIdx) => (
                  <motion.li
                    key={mIdx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 + mIdx * 0.05 }}
                    className="flex items-center gap-2 bg-white/40 px-3 py-2 rounded-lg text-sm font-medium"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-current opacity-40" />
                    {member}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
            <LayoutGrid className="w-10 h-10" />
          </div>
          <p className="text-slate-500 font-medium">设定好每组人数后，点击“重新分组”开始</p>
        </div>
      )}
    </div>
  );
}
