import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { RateLimitStatus } from './RateLimitStatus';

type AIStatusPageProps = {
  onNavigate: (page: string) => void;
};

export function AIStatusPage({ onNavigate }: AIStatusPageProps) {
  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Background */}
      <div className="fixed inset-0 z-0 ayur-gradient" />

      {/* Back Button */}
      <Button
        onClick={() => onNavigate('settings')}
        variant="ghost"
        className="absolute top-6 left-6 z-20"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Back to Settings
      </Button>

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            AI Service Status
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor the current status of OpenAI API services and quota limits
          </p>
        </div>
        
        <RateLimitStatus />
      </div>
    </div>
  );
}