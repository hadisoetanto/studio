
'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Bell, Music, Square } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const TimePicker = ({ value, onChange, max }: { value: number, onChange: (value: number) => void, max: number }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const itemHeight = 64; // h-16
  const containerHeight = 256; // h-64
  const isScrolling = useRef(false);

  const numbers = useMemo(() => {
    const baseNumbers = Array.from({ length: max + 1 }, (_, i) => i);
    return [...baseNumbers, ...baseNumbers, ...baseNumbers];
  }, [max]);

  useEffect(() => {
    if (scrollRef.current && !isScrolling.current) {
      const initialScrollTop = (value + max + 1) * itemHeight;
      scrollRef.current.scrollTo({ top: initialScrollTop, behavior: 'instant' as ScrollBehavior });
    }
  }, [value, itemHeight, max]);

  const handleScroll = useMemo(() => {
    let timeout: NodeJS.Timeout;
    return () => {
      isScrolling.current = true;
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        isScrolling.current = false;
        if (scrollRef.current) {
          const { scrollTop, scrollHeight } = scrollRef.current;
          const selectedIndex = Math.round(scrollTop / itemHeight);
          const newNumber = selectedIndex % (max + 1);
          
          if (value !== newNumber) {
            onChange(newNumber);
          }

          const middleSectionStart = (max + 1) * itemHeight;

          if (scrollTop < itemHeight * (max + 1) * 0.5) {
             scrollRef.current.scrollTo({ top: scrollTop + middleSectionStart, behavior: 'instant' as ScrollBehavior });
          } else if (scrollTop > scrollHeight - itemHeight * (max + 1) * 1.5) {
             scrollRef.current.scrollTo({ top: scrollTop - middleSectionStart, behavior: 'instant' as ScrollBehavior });
          }
        }
      }, 150);
    };
  }, [onChange, value, max, itemHeight]);


  return (
    <div className="relative h-64 w-24">
      <div 
        ref={scrollRef} 
        onScroll={handleScroll}
        className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar text-center"
        style={{ height: `${containerHeight}px` }}
      >
        <div style={{ height: `${(containerHeight - itemHeight) / 2}px` }}></div> {/* Padding top */}
        {numbers.map((num, index) => (
          <div
            key={index}
            className={cn(
              "snap-center h-16 flex items-center justify-center text-4xl transition-all duration-200",
              value === num ? 'font-bold text-primary scale-125' : 'text-gray-300'
            )}
            style={{ height: `${itemHeight}px` }}
            onClick={() => onChange(num)}
          >
            {String(num).padStart(2, '0')}
          </div>
        ))}
        <div style={{ height: `${(containerHeight - itemHeight) / 2}px` }}></div> {/* Padding bottom */}
      </div>
      <div 
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
      >
        <div className="w-full h-16 border-y-2 border-primary/50"></div>
      </div>
    </div>
  );
};

const alarmSounds = [
    { id: 'alarm1', name: 'Alarm 1', src: '/audio/alarm1.mp3' },
    { id: 'alarm2', name: 'Alarm 2', src: '/audio/alarm2.mp3' },
    { id: 'alarm3', name: 'Alarm 3', src: '/audio/alarm3.mp3' },
];

export default function TimerPage() {
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const [totalSeconds, setTotalSeconds] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isSettingTime, setIsSettingTime] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  
  const [selectedAlarm, setSelectedAlarm] = useState(alarmSounds[0].id);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // This effect handles the countdown logic
    if (isActive && remainingSeconds > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingSeconds(prev => prev - 1);
      }, 1000);
    } else if (remainingSeconds <= 0 && isActive) {
      setIsActive(false);
      setIsFinished(true);
      if (audioRef.current) {
        audioRef.current.play();
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, remainingSeconds]);

  useEffect(() => {
    // This effect updates the audio source when the alarm selection changes
    const sound = alarmSounds.find(s => s.id === selectedAlarm);
    if (sound) {
      const audio = new Audio(sound.src);
      audio.loop = true;
      audioRef.current = audio;
    }
  }, [selectedAlarm]);
  
  const handleStart = () => {
    const total = minutes * 60 + seconds;
    if (total > 0) {
      setTotalSeconds(total);
      setRemainingSeconds(total);
      setIsActive(true);
      setIsSettingTime(false);
      setIsFinished(false);
    }
  };

  const handlePauseToggle = () => {
    setIsActive(!isActive);
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsActive(false);
    setIsSettingTime(true);
    setIsFinished(false);
    setRemainingSeconds(0);
    setTotalSeconds(0);
    setMinutes(0);
    setSeconds(0);
  };

  const formatTime = (timeInSeconds: number) => {
    const m = Math.floor(timeInSeconds / 60);
    const s = timeInSeconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };
  
  const totalDurationText = useMemo(() => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    
    const parts = [];
    if (m > 0) {
        parts.push(`${m} min.`);
    }
    if (s > 0) {
        parts.push(`${s} sec.`);
    }

    if (parts.length === 0) return '';
    
    return `Total ${parts.join(' ')}`;

  }, [totalSeconds]);

  const progress = totalSeconds > 0 ? (remainingSeconds / totalSeconds) * 100 : 0;
  const circumference = 2 * Math.PI * 140; // 2 * pi * radius
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div data-page="timer">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header title="Timer" />
        
        <div className="flex-1 flex flex-col items-center justify-start text-center">
          <div className='h-8' />
          {isSettingTime ? (
            <div className="flex flex-col items-center gap-36">
              <div className="w-full flex justify-center items-center gap-4">
                <TimePicker value={minutes} onChange={setMinutes} max={59} />
                <TimePicker value={seconds} onChange={setSeconds} max={59} />
              </div>
              <div className="flex items-center justify-center space-x-8">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                          variant="outline"
                          size="lg"
                          className="w-32 h-16 rounded-full bg-gray-200 shadow-sm"
                        >
                          <Bell className="h-8 w-8" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuRadioGroup value={selectedAlarm} onValueChange={setSelectedAlarm}>
                        {alarmSounds.map(sound => (
                            <DropdownMenuRadioItem key={sound.id} value={sound.id} className="cursor-pointer">
                                <Music className="h-4 w-4 mr-2" />
                                {sound.name}
                            </DropdownMenuRadioItem>
                        ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                </DropdownMenu>

                <Button
                  size="lg"
                  className="w-32 h-16 rounded-full bg-primary text-primary-foreground shadow-lg"
                  onClick={handleStart}
                  disabled={minutes === 0 && seconds === 0}
                >
                  <Play className="h-8 w-8" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-36">
              <div className="relative w-80 h-80 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90">
                  <defs>
                    <linearGradient id="timerGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#4fd1c5" />
                      <stop offset="25%" stopColor="#38b2ac" />
                      <stop offset="50%" stopColor="#805ad5" />
                      <stop offset="75%" stopColor="#f687b3" />
                      <stop offset="100%" stopColor="#e53e3e" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="50%"
                    cy="50%"
                    r="140"
                    strokeWidth="4"
                    stroke="hsl(var(--border))"
                    fill="transparent"
                    className="transform-center"
                  />
                  <circle
                    cx="50%"
                    cy="50%"
                    r="140"
                    strokeWidth="4"
                    stroke="url(#timerGradient)"
                    fill="transparent"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transform-center transition-all duration-1000"
                  />
                </svg>
                <div className="z-10">
                  <p className="text-7xl tracking-tighter">{formatTime(remainingSeconds)}</p>
                  <p className="text-sm text-gray-400 mt-2">{totalDurationText}</p>
                </div>
              </div>
              <div className="relative flex items-center justify-center w-[280px]">
                  <div
                    className={cn(
                        'absolute left-0 transition-all duration-300',
                        isFinished && 'left-1/2 -translate-x-1/2'
                    )}
                  >
                    <Button
                        variant="destructive"
                        size="lg"
                        className="w-32 h-16 rounded-full shadow-sm"
                        onClick={handleReset}
                    >
                        <Square className="h-8 w-8" />
                    </Button>
                  </div>
                  <div
                    className={cn(
                      'absolute right-0 transition-opacity duration-300',
                      isFinished && 'opacity-0'
                    )}
                  >
                    <Button
                        size="lg"
                        className="w-32 h-16 rounded-full bg-primary text-primary-foreground shadow-lg"
                        onClick={handlePauseToggle}
                    >
                        {isActive ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
                    </Button>
                  </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
