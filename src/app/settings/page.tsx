'use client';

import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useTheme } from '@/hooks/use-theme';
import { Sun, Moon } from 'lucide-react';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div data-page="settings">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50 dark:bg-zinc-900">
        <Header title="Settings" />

        <div className="space-y-4">
          <Card className="p-4 rounded-xl shadow-sm">
            <h2 className="font-semibold text-base mb-4">Appearance</h2>
            <RadioGroup
              defaultValue={theme}
              onValueChange={(value) => setTheme(value as 'light' | 'dark')}
            >
              <div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-800">
                <RadioGroupItem value="light" id="light" />
                <Label htmlFor="light" className="flex items-center cursor-pointer">
                  <Sun className="h-5 w-5 mr-2" />
                  Light
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-800">
                <RadioGroupItem value="dark" id="dark" />
                <Label htmlFor="dark" className="flex items-center cursor-pointer">
                  <Moon className="h-5 w-5 mr-2" />
                  Dark
                </Label>
              </div>
            </RadioGroup>
          </Card>
        </div>
      </div>
    </div>
  );
}
