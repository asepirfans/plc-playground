"use client";

import { useLadderStore } from "@/store/useLadderStore";
import { CheckCircle2, XCircle, HelpCircle, Play, RotateCcw, ArrowLeft, Trophy } from "lucide-react";
import { useState, useEffect } from "react";

export function ChallengePanel() {
  const { 
    currentChallenge, 
    testResults, 
    runChallengeValidation, 
    resetChallenge, 
    selectChallenge 
  } = useLadderStore();

  const [activeTab, setActiveTab] = useState<'details' | 'tests'>('details');

  // Auto switch to tests tab when results arrive
  useEffect(() => {
    if (testResults) {
      setActiveTab('tests');
    }
  }, [testResults]);

  if (!currentChallenge) return null;

  const difficultyColors = {
    Easy: 'bg-green-100 text-green-800 border-green-200',
    Medium: 'bg-amber-100 text-amber-800 border-amber-200',
    Hard: 'bg-rose-100 text-rose-800 border-rose-200'
  };

  // Convert simple markdown headings & lists to structured elements
  const renderDescription = (text: string) => {
    return text.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('### ')) {
        return (
          <h4 key={index} className="text-sm font-bold text-slate-800 mt-4 mb-2 uppercase tracking-wide">
            {paragraph.replace('### ', '')}
          </h4>
        );
      }
      if (paragraph.startsWith('- ')) {
        return (
          <ul key={index} className="list-disc pl-5 space-y-1 text-slate-600 text-sm mb-3">
            {paragraph.split('\n').map((item, itemIdx) => (
              <li key={itemIdx}>{item.replace('- ', '').replace(/`/g, '')}</li>
            ))}
          </ul>
        );
      }
      return (
        <p key={index} className="text-sm text-slate-600 leading-relaxed mb-3">
          {paragraph.replace(/`/g, '')}
        </p>
      );
    });
  };

  const allPassed = testResults?.passed ?? false;

  return (
    <div className="w-80 border-r bg-white h-full flex flex-col shadow-sm select-none z-10">
      {/* Header */}
      <div className="p-4 border-b bg-slate-50 flex items-center justify-between">
        <button 
          onClick={() => selectChallenge(null)}
          className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
        >
          <ArrowLeft size={14} />
          Exit Challenge
        </button>
        <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold border ${difficultyColors[currentChallenge.difficulty]}`}>
          {currentChallenge.difficulty}
        </span>
      </div>

      <div className="p-4 bg-white border-b">
        <h3 className="font-bold text-slate-800 text-lg leading-tight">{currentChallenge.title}</h3>
      </div>

      {/* Tabs */}
      <div className="flex border-b bg-slate-50 text-sm font-medium">
        <button
          onClick={() => setActiveTab('details')}
          className={`flex-1 py-3 text-center border-b-2 transition-colors ${
            activeTab === 'details'
              ? 'border-indigo-600 text-indigo-600 font-bold bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Problem Details
        </button>
        <button
          onClick={() => setActiveTab('tests')}
          className={`flex-1 py-3 text-center border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
            activeTab === 'tests'
              ? 'border-indigo-600 text-indigo-600 font-bold bg-white'
              : 'border-transparent text-slate-600 hover:text-slate-900'
          }`}
        >
          Test Results
          {testResults && (
            <span className={`w-2 h-2 rounded-full ${allPassed ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
          )}
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'details' ? (
          <div className="space-y-4">
            {/* Description */}
            <div>{renderDescription(currentChallenge.description)}</div>

            {/* Target I/O Configuration */}
            <div className="border rounded-xl overflow-hidden bg-slate-50 p-3 mt-4 space-y-3">
              <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Required Tag Configurations</h5>
              
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">Inputs (X)</span>
                {currentChallenge.ioConfig.inputs.map((io) => (
                  <div key={io.tag} className="flex items-start gap-2 text-xs">
                    <span className="font-mono bg-green-50 text-green-700 font-bold px-1.5 py-0.5 rounded border border-green-200">{io.tag}</span>
                    <div>
                      <strong className="text-slate-800">{io.label}</strong>
                      <span className="text-slate-500 block text-[10px]">{io.description}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t">
                <span className="text-[10px] font-bold text-slate-400 block tracking-wider uppercase">Outputs (Y)</span>
                {currentChallenge.ioConfig.outputs.map((io) => (
                  <div key={io.tag} className="flex items-start gap-2 text-xs">
                    <span className="font-mono bg-blue-50 text-blue-700 font-bold px-1.5 py-0.5 rounded border border-blue-200">{io.tag}</span>
                    <div>
                      <strong className="text-slate-800">{io.label}</strong>
                      <span className="text-slate-500 block text-[10px]">{io.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Test Results list */}
            {!testResults ? (
              <div className="text-center py-8 text-slate-400 flex flex-col items-center justify-center gap-2">
                <HelpCircle size={32} className="text-slate-300" />
                <p className="text-sm">No test results yet.</p>
                <p className="text-xs max-w-[200px]">Click "Run Validation Tests" at the bottom to verify your PLC program.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Master Status */}
                {allPassed ? (
                  <div className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 shadow-sm">
                    <Trophy className="text-green-600 animate-bounce" size={32} />
                    <h4 className="font-bold text-sm">Challenge Solved!</h4>
                    <p className="text-xs text-green-600">All test sequences completed successfully.</p>
                  </div>
                ) : (
                  <div className="bg-rose-50 border border-rose-200 text-rose-800 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 shadow-sm">
                    <XCircle className="text-rose-600" size={32} />
                    <h4 className="font-bold text-sm">Tests Failed</h4>
                    <p className="text-xs text-rose-600">Some test assertions did not match output expectations.</p>
                  </div>
                )}

                {/* Case details */}
                {testResults.testCases.map((tc, idx) => (
                  <div key={idx} className="border rounded-xl overflow-hidden bg-white shadow-sm">
                    {/* TC Header */}
                    <div className={`px-3 py-2 border-b flex items-center justify-between ${
                      tc.passed ? 'bg-green-50/50' : 'bg-rose-50/50'
                    }`}>
                      <span className="text-xs font-bold text-slate-700">{tc.name}</span>
                      {tc.passed ? (
                        <CheckCircle2 size={16} className="text-green-600" />
                      ) : (
                        <XCircle size={16} className="text-rose-600" />
                      )}
                    </div>

                    {/* Step log list */}
                    <div className="divide-y text-xs font-mono">
                      {tc.steps.map((step, sIdx) => (
                        <div key={sIdx} className="p-2.5 space-y-1">
                          <div className="flex justify-between items-center text-[10px] text-slate-400">
                            <span>Time: {step.timeMs}ms</span>
                            <span className={step.passed ? 'text-green-600 font-bold' : 'text-rose-600 font-bold'}>
                              {step.passed ? 'PASS' : 'FAIL'}
                            </span>
                          </div>
                          <p className="text-slate-600 font-sans text-xs">{step.description}</p>
                          
                          {/* Assertion comparison details */}
                          <div className="grid grid-cols-2 gap-1.5 pt-1 text-[10px]">
                            {Object.keys(step.expected).map((tag) => {
                              const exp = step.expected[tag];
                              const act = step.actual[tag];
                              const isMatch = exp === act;
                              return (
                                <div key={tag} className={`p-1 rounded flex justify-between ${
                                  isMatch ? 'bg-slate-50 text-slate-600' : 'bg-rose-50 border border-rose-100 text-rose-700'
                                }`}>
                                  <span>{tag}:</span>
                                  <span>
                                    {act ? 'ON' : 'OFF'} (Exp: {exp ? 'ON' : 'OFF'})
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="p-4 border-t bg-slate-50 space-y-2 flex flex-col">
        <button
          onClick={runChallengeValidation}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-bold shadow-md shadow-indigo-100 hover:shadow-none transition-all text-sm"
        >
          <Play size={16} />
          Run Validation Tests
        </button>
        <button
          onClick={resetChallenge}
          className="w-full flex items-center justify-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 py-2 rounded-lg font-bold transition-all text-xs"
        >
          <RotateCcw size={14} />
          Reset Workspace
        </button>
      </div>
    </div>
  );
}
