
'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Play, Pause, Bell, Music, Square } from 'lucide-react';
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

const TimerTicks = ({ totalSeconds, remainingSeconds }: { totalSeconds: number, remainingSeconds: number }) => {
  const numTicks = 60;
  const radius = 140;
  const center = 150;

  const getGradientColor = (fraction: number) => {
    const colors = [
      { r: 79, g: 209, b: 197 }, // teal
      { r: 56, g: 178, b: 172 },
      { r: 128, g: 90, b: 213 }, // purple
      { r: 246, g: 135, b: 179 },
      { r: 229, g: 62, b: 62 },   // red
    ];
    
    const colorIndex = fraction * (colors.length - 1);
    const lowIndex = Math.floor(colorIndex);
    const highIndex = Math.ceil(colorIndex);
    const remainder = colorIndex - lowIndex;

    if (highIndex >= colors.length) return `rgb(${colors[colors.length-1].r}, ${colors[colors.length-1].g}, ${colors[colors.length-1].b})`;

    const r = Math.round(colors[lowIndex].r * (1 - remainder) + colors[highIndex].r * remainder);
    const g = Math.round(colors[lowIndex].g * (1 - remainder) + colors[highIndex].g * remainder);
    const b = Math.round(colors[lowIndex].b * (1 - remainder) + colors[highIndex].b * remainder);

    return `rgb(${r}, ${g}, ${b})`;
  }

  const ticks = [];
  const progressPercentage = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
  const activeTicks = Math.ceil(progressPercentage * numTicks);

  for (let i = 0; i < numTicks; i++) {
    const angle = (i / numTicks) * 360 - 90;
    const rad = (angle * Math.PI) / 180;
    
    const isMainTick = i === 0 || i === 30;
    const tickLength = 8.5;
    const outerRadius = radius + (isMainTick ? 5 : 0);
    const innerRadius = radius - tickLength - (isMainTick ? 5 : 0);

    const x1 = center + innerRadius * Math.cos(rad);
    const y1 = center + innerRadius * Math.sin(rad);
    const x2 = center + outerRadius * Math.cos(rad);
    const y2 = center + outerRadius * Math.sin(rad);
    
    const isActive = i < activeTicks;
    const colorFraction = (numTicks - i) / numTicks;

    ticks.push(
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={isActive ? getGradientColor(colorFraction) : 'hsl(var(--border))'}
        strokeWidth="3"
        strokeLinecap="round"
      />
    );
  }

  return (
    <svg width="300" height="300" viewBox="0 0 300 300">
      {ticks}
    </svg>
  );
};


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

  return (
    <div data-page="timer">
      <div className="flex flex-col min-h-screen p-6 pb-12 space-y-8 bg-gray-50">
        <Header title="Timer" rightAction={null} />
        
        <div className="flex-1 flex flex-col items-center justify-center text-center">
            <div className="flex flex-col items-center justify-center h-full">
                <div className="h-[320px] flex items-center justify-center">
                  {isSettingTime ? (
                      <div className="flex justify-center items-center gap-4">
                          <TimePicker value={minutes} onChange={setMinutes} max={59} />
                          <TimePicker value={seconds} onChange={setSeconds} max={59} />
                      </div>
                  ) : (
                      <div className="relative w-80 h-80 flex items-center justify-center">
                          <TimerTicks totalSeconds={totalSeconds} remainingSeconds={remainingSeconds} />
                          <div className="absolute z-10">
                              <p className="text-7xl tracking-tighter">{isFinished ? "Done!" : formatTime(remainingSeconds)}</p>
                              <p className="text-sm text-gray-400 mt-2">{totalDurationText}</p>
                          </div>
                      </div>
                  )}
                </div>
                
                <div className="my-8" />

                {isSettingTime ? (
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
                ) : (
                  <div className="flex items-center justify-center w-full">
                      <div
                          className={cn(
                              'transition-all duration-300 ease-in-out',
                              !isFinished && 'mr-8'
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
                              'transition-all duration-300 ease-in-out',
                              isFinished ? 'w-0 opacity-0' : 'w-32 opacity-100'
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
                )}
            </div>
        </div>
      </div>
    </div>
  );
}



