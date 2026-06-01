import React, { useState } from 'react';
import { generateMathQuestion } from '../services/gemini';
import QuizCard from '../components/QuizCard';
import { BrainCircuit, Settings2, Sparkles, Loader2 } from 'lucide-react';

const TOPICS = ['Algebra', 'Calculus', 'Geometry', 'Trigonometry', 'Statistics'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

const PracticeHub: React.FC = () => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [difficulty, setDifficulty] = useState(DIFFICULTIES[0]);
  const [currentQuiz, setCurrentQuiz] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setCurrentQuiz(null);
    try {
      const quiz = await generateMathQuestion(topic, difficulty);
      setCurrentQuiz(quiz);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <BrainCircuit className="w-8 h-8 text-brand-primary" />
            Practice Hub
          </h1>
          <p className="text-slate-400 mt-1">Master math with personalized AI-generated questions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-slate-800 border border-slate-700 rounded-3xl p-6 shadow-lg">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-brand-primary" />
              Quiz Settings
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Select Topic</label>
                <div className="grid grid-cols-1 gap-2">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTopic(t)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium text-left transition-all ${
                        topic === t
                          ? "bg-brand-primary text-white border-brand-primary"
                          : "bg-slate-900 text-slate-400 border border-slate-700 hover:border-slate-500"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Difficulty Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {DIFFICULTIES.map((d) => (
                    <button
                      key={d}
                      onClick={() => setDifficulty(d)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        difficulty === d
                          ? "bg-brand-primary text-white border-brand-primary"
                          : "bg-slate-900 text-slate-400 border border-slate-700 hover:border-slate-500"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="w-full mt-4 bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/20"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Question
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Question Display Area */}
        <div className="lg:col-span-2">
          {isLoading ? (
            <div className="h-64 bg-slate-800/50 border border-slate-700 border-dashed rounded-3xl flex flex-col items-center justify-center text-slate-500">
              <Loader2 className="w-10 h-10 animate-spin mb-4 text-brand-primary/50" />
              <p>Gemini is crafting a unique problem for you...</p>
            </div>
          ) : currentQuiz ? (
            <QuizCard quiz={currentQuiz} onNext={handleGenerate} />
          ) : (
            <div className="h-64 bg-slate-800/50 border border-slate-700 border-dashed rounded-3xl flex flex-col items-center justify-center text-slate-500 text-center p-8">
              <BrainCircuit className="w-12 h-12 mb-4 opacity-20" />
              <h3 className="text-xl font-medium text-slate-300">Ready to test your skills?</h3>
              <p className="mt-2 max-w-sm">Select a topic and difficulty on the left to generate your first math challenge.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PracticeHub;
