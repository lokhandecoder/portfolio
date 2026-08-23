import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, RotateCcw, Heart, Sparkles, User, ArrowRight } from 'lucide-react';

export const InteractiveShowcase: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [name, setName] = useState<string>('');
  const [liked, setLiked] = useState<boolean>(false);
  const [likesCount, setLikesCount] = useState<number>(42);

  const handleLike = () => {
    if (liked) {
      setLikesCount((prev) => prev - 1);
      setLiked(false);
    } else {
      setLikesCount((prev) => prev + 1);
      setLiked(true);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <section id="interactive-showcase" className="w-full space-y-6">
      {/* Greeting Banner */}
      <div className="bg-white border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-100">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-stone-900 tracking-tight">
              {name.trim() ? `Hello, ${name.trim()}!` : 'Welcome to your React App'}
            </h1>
            <p className="text-stone-600 text-sm sm:text-base mt-1">
              A clean, fast, and structured foundation ready for your components and ideas.
            </p>
          </div>

          <button
            id="like-button"
            type="button"
            onClick={handleLike}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 self-start sm:self-auto cursor-pointer ${
              liked
                ? 'bg-rose-50 text-rose-700 border border-rose-200 shadow-xs'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80 border border-stone-200/60'
            }`}
          >
            <Heart className={`w-4 h-4 transition-transform duration-200 ${liked ? 'fill-rose-600 text-rose-600 scale-110' : 'text-stone-500'}`} />
            <span>{likesCount}</span>
          </button>
        </div>

        {/* Dynamic Name Input */}
        <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="user-name-input" className="block text-xs font-semibold uppercase tracking-wider text-stone-500">
              Personalize Greeting
            </label>
            <div className="relative flex items-center">
              <User className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
              <input
                id="user-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-stone-900/10 focus:border-stone-400 transition-colors"
                maxLength={40}
              />
              {name && (
                <button
                  type="button"
                  onClick={() => setName('')}
                  className="absolute right-3 text-xs text-stone-400 hover:text-stone-600 px-1 py-0.5"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="text-xs text-stone-500">
              Type to see two-way data binding update in real time.
            </p>
          </div>

          {/* Interactive Counter Card */}
          <div className="bg-stone-50 border border-stone-200/70 rounded-xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Interactive State Counter
              </span>
              <button
                id="reset-counter-btn"
                type="button"
                onClick={handleReset}
                title="Reset counter"
                className="text-stone-400 hover:text-stone-700 transition-colors p-1 rounded-md hover:bg-stone-200/60"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-between mt-3">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-stone-900 tracking-tight font-mono">
                  {count}
                </span>
                <span className="text-xs text-stone-500">clicks recorded</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  id="counter-decrement-btn"
                  type="button"
                  onClick={() => setCount((c) => c - 1)}
                  className="w-8 h-8 rounded-lg bg-white border border-stone-200 text-stone-700 hover:bg-stone-100 flex items-center justify-center transition-colors shadow-xs active:scale-95 cursor-pointer"
                  aria-label="Decrement"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <button
                  id="counter-increment-btn"
                  type="button"
                  onClick={() => setCount((c) => c + 1)}
                  className="w-8 h-8 rounded-lg bg-stone-900 text-white hover:bg-stone-800 flex items-center justify-center transition-colors shadow-xs active:scale-95 cursor-pointer"
                  aria-label="Increment"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
