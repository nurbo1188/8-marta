import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, MapPin, Calendar, Clock, Sparkles, Send } from 'lucide-react';
import { FallingFlowers } from './components/FallingFlowers';
import { Fireworks } from './components/Fireworks';

type Screen = 'welcome' | 'envelope' | 'nameInput' | 'greeting' | 'invitation' | 'question' | 'final';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [userName, setUserName] = useState('');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noButtonScale, setNoButtonScale] = useState(1);
  const [noButtonAttempts, setNoButtonAttempts] = useState(0);
  const [isNoButtonVisible, setIsNoButtonVisible] = useState(true);

  const nextScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleNoButtonHover = () => {
    if (noButtonAttempts >= 6) {
      setIsNoButtonVisible(false);
      return;
    }

    const x = Math.random() * 260 - 130;
    const y = Math.random() * 160 - 80;
    setNoButtonPos({ x, y });
    setNoButtonScale(prev => Math.max(0.3, prev - 0.12));
    setNoButtonAttempts(prev => prev + 1);
  };

  const triggerConfetti = useCallback(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }, []);

  useEffect(() => {
    if (currentScreen === 'greeting' || currentScreen === 'final') {
      triggerConfetti();
    }
  }, [currentScreen, triggerConfetti]);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden p-4">
      <FallingFlowers />
      
      <AnimatePresence mode="wait">
        {currentScreen === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="z-10 text-center max-w-[420px] w-full"
          >
            <motion.h1 
              className="text-4xl md:text-5xl font-serif text-pink-600 mb-8 drop-shadow-sm"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              🌸 Праздничное <br/> приглашение 🌸
            </motion.h1>
            <button 
              onClick={() => nextScreen('envelope')}
              className="btn-primary flex items-center gap-2 mx-auto"
            >
              Открыть приглашение
              <Sparkles className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {currentScreen === 'envelope' && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="z-10 w-full max-w-[320px] aspect-[4/3] relative cursor-pointer"
            onClick={() => nextScreen('nameInput')}
          >
            <div className="w-full h-full bg-pink-200 rounded-lg shadow-2xl relative overflow-hidden border-4 border-white">
              {/* Envelope Flap */}
              <motion.div 
                className="absolute top-0 left-0 w-full h-1/2 bg-pink-300 origin-top z-20"
                initial={{ rotateX: 0 }}
                animate={{ rotateX: -160 }}
                transition={{ delay: 0.5, duration: 1 }}
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />
              {/* Letter inside */}
              <motion.div 
                className="absolute inset-4 bg-white rounded shadow-inner z-10 flex items-center justify-center p-4 text-center"
                initial={{ y: 0 }}
                animate={{ y: -40 }}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                <p className="font-serif text-xl text-pink-500">Вам письмо...</p>
              </motion.div>
              {/* Envelope Body */}
              <div className="absolute bottom-0 left-0 w-full h-full bg-pink-200 z-0" style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%, 100% 0, 50% 50%)' }} />
            </div>
            <p className="text-center mt-6 text-pink-600 font-medium animate-pulse">Нажмите, чтобы открыть</p>
          </motion.div>
        )}

        {currentScreen === 'nameInput' && (
          <motion.div
            key="nameInput"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="glass z-10 p-8 rounded-3xl w-full max-w-[380px] text-center"
          >
            <h2 className="text-2xl font-semibold text-pink-600 mb-6">Введите ваше имя</h2>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Ваше имя..."
              className="w-full p-4 rounded-2xl border-2 border-pink-200 focus:border-pink-400 outline-none text-lg mb-6 transition-all"
            />
            <button
              disabled={!userName.trim()}
              onClick={() => nextScreen('greeting')}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Продолжить
            </button>
          </motion.div>
        )}

        {currentScreen === 'greeting' && (
          <motion.div
            key="greeting"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="glass z-10 p-8 rounded-3xl w-full max-w-[400px] text-center relative"
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-2">
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 2 }}><Heart className="text-pink-500 fill-pink-500 w-8 h-8" /></motion.div>
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}><Heart className="text-purple-500 fill-purple-500 w-10 h-10" /></motion.div>
              <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}><Heart className="text-pink-400 fill-pink-400 w-8 h-8" /></motion.div>
            </div>
            
            <h2 className="text-3xl font-serif text-pink-600 mb-4">Дорогая {userName}!</h2>
            <p className="text-lg leading-relaxed text-slate-700 mb-8">
              Поздравляем Вас с Международным женским днём! <br/><br/>
              Желаем счастья, вдохновения, весеннего настроения и улыбок!
            </p>
            
            <button
              onClick={() => nextScreen('invitation')}
              className="btn-primary w-full"
            >
              Посмотреть приглашение
            </button>
          </motion.div>
        )}

        {currentScreen === 'invitation' && (
          <motion.div
            key="invitation"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass z-10 p-8 rounded-3xl w-full max-w-[400px] border-2 border-gold/30"
          >
            <div className="text-center mb-8">
              <span className="text-4xl">🌷</span>
              <h2 className="text-4xl font-elegant text-gold mt-2">Приглашение</h2>
            </div>
            
            <p className="text-center text-slate-700 mb-8 font-medium">
              Приглашаем Вас на праздничное мероприятие, посвященное Международному женскому дню.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-3 bg-white/50 rounded-2xl">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">Где</p>
                  <p className="font-semibold">Школа №12</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-3 bg-white/50 rounded-2xl">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-500">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">Когда</p>
                  <p className="font-semibold">6 марта</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 p-3 bg-white/50 rounded-2xl">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider">Во сколько</p>
                  <p className="font-semibold">14:00</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => nextScreen('question')}
              className="btn-primary w-full"
            >
              Далее
            </button>
          </motion.div>
        )}

        {currentScreen === 'question' && (
          <motion.div
            key="question"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass z-10 p-8 rounded-3xl w-full max-w-[380px] text-center"
          >
            <h2 className="text-2xl font-semibold text-pink-600 mb-10">Вы примете наше приглашение?</h2>
            
            <div className="flex flex-col gap-4 relative h-48 items-center justify-center">
              <button
                onClick={() => nextScreen('final')}
                className="btn-primary w-full z-10"
              >
                ДА
              </button>
              
              <AnimatePresence>
                {isNoButtonVisible && (
                  <motion.button
                    key="no-button"
                    initial={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0, transition: { duration: 0.3 } }}
                    animate={{ 
                      x: noButtonPos.x, 
                      y: noButtonPos.y,
                      scale: noButtonScale
                    }}
                    onMouseEnter={handleNoButtonHover}
                    onTouchStart={handleNoButtonHover}
                    onClick={handleNoButtonHover}
                    className="px-8 py-4 rounded-full bg-slate-200 text-slate-500 font-semibold text-lg transition-all shadow-md w-full origin-center"
                  >
                    {noButtonAttempts < 6 ? 'НЕТ' : 'Ну ладно...'}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {currentScreen === 'final' && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center max-w-[420px] w-full"
          >
            <Fireworks />
            <div className="glass p-10 rounded-full aspect-square flex flex-col items-center justify-center border-4 border-pink-300 shadow-2xl">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-6xl mb-4"
              >
                💝
              </motion.div>
              <h2 className="text-4xl font-serif text-pink-600 mb-4">Спасибо!</h2>
              <p className="text-xl text-slate-700">
                Будем рады видеть <br/> Вас на празднике!
              </p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12"
            >
              <button 
                onClick={() => window.location.reload()}
                className="text-pink-400 font-medium flex items-center gap-2 mx-auto"
              >
                Вернуться в начало
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
