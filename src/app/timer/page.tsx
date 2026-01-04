'use client';

import { Header } from '@/components/layout/Header';

export default function TimerPage() {
  return (
    <div data-page="timer">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header title="Timer" />
        {/* Timer implementation will go here */}
      </div>
    </div>
  );
}
