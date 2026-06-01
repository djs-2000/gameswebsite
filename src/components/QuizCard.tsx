import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { CheckCircle2, XCircle, Info, ChevronRight, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizQuestion {
  question: string;
  answer: string;
  explanation: string;
}

interface QuizCardProps {
  quiz: QuizQuestion;
  onNext: () => void;
}

const QuizCard: React.FC<QuizCardProps> = ({ quiz, onNext }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const checkAnswer = () => {
    const isRight = userAnswer.trim().toLowerCase() === quiz.answer.trim().toLowerCase();
    setIsCorrect(isRight);
    setIsChecked(true);
  };

  const handleNext = () => {
    setUserAnswer('');
    setIsChecked(false);
    setShowExplanation(false);
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-xl"
    >
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full border border-brand-primary/20">
          Question
        </span>
        <div className="mt-6 text-xl text-slate-100 leading-relaxed">
          <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
            {quiz.question}
          </ReactMarkdown>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={isChecked}
            placeholder="Type your answer here..."
            className="w-full bg-slate-900 border border-slate-700 text-white rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all disabled:opacity-70"
          />
          {isChecked && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              ) : (
                <XCircle className="w-6 h-6 text-red-500" />
              )}
            </div>
          )}
        </div>

        <div className="flex gap-3">
          {!isChecked ? (
            <button
              onClick={checkAnswer}
              disabled={!userAnswer.trim()}
              className="flex-1 bg-brand-primary hover:bg-brand-secondary text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 rounded-xl transition-all flex items-center justify-center gap-2"
            >
              Next Question <ChevronRight className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="px-4 py-3 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-xl transition-all"
            title="Show Explanation"
          >
            <Info className="w-6 h-6" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 pt-8 border-t border-slate-700 overflow-hidden"
          >
            <h4 className="font-bold text-slate-100 mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-primary" />
              AI Step-by-Step Explanation
            </h4>
            <div className="text-slate-400 text-sm prose prose-invert prose-sm max-w-none">
              <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                {quiz.explanation}
              </ReactMarkdown>
            </div>
            {!isCorrect && isChecked && (
                <div className="mt-4 p-3 bg-brand-primary/5 rounded-lg border border-brand-primary/20 text-xs">
                    <span className="font-bold text-brand-primary">Correct Answer:</span> {quiz.answer}
                </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default QuizCard;
