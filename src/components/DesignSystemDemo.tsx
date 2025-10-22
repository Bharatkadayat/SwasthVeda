import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Leaf, Heart, Zap, Sun, Moon } from 'lucide-react';

interface DesignSystemDemoProps {
  onNavigate: (page: string) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export function DesignSystemDemo({ onNavigate, isDarkMode, onToggleTheme }: DesignSystemDemoProps) {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  return (
    <div className="min-h-screen p-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center ayur-neon-glow">
            <Leaf className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="ayur-neon-text">SwasthVedha Design System</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Ayurveda-inspired glassmorphic design with earthy colors and neon accents
        </p>
        
        {/* Theme Toggle */}
        <Button
          onClick={onToggleTheme}
          variant="outline"
          size="sm"
          className="ayur-glass-card ayur-neon-border"
        >
          {isDarkMode ? <Sun className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />}
          {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </Button>
      </div>

      {/* Color Palette */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-accent" />
            Color Palette
          </CardTitle>
          <CardDescription>Ayurveda-inspired colors with natural harmony</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Primary Colors */}
          <div>
            <h3 className="font-medium mb-3">Primary Colors</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-lg mx-auto mb-2 shadow-lg"></div>
                <p className="text-sm font-medium">Primary</p>
                <p className="text-xs text-muted-foreground">Forest Green</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-lg mx-auto mb-2 shadow-lg"></div>
                <p className="text-sm font-medium">Secondary</p>
                <p className="text-xs text-muted-foreground">Sage Green</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-lg mx-auto mb-2 ayur-neon-glow"></div>
                <p className="text-sm font-medium">Accent</p>
                <p className="text-xs text-muted-foreground">Neon Green</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-muted rounded-lg mx-auto mb-2 shadow-lg"></div>
                <p className="text-sm font-medium">Muted</p>
                <p className="text-xs text-muted-foreground">Soft Green</p>
              </div>
            </div>
          </div>

          {/* Earth Tones */}
          <div>
            <h3 className="font-medium mb-3">Earth Tones</h3>
            <div className="grid grid-cols-5 gap-4">
              {[
                { name: 'Sage', class: 'bg-[var(--earth-sage)]' },
                { name: 'Moss', class: 'bg-[var(--earth-moss)]' },
                { name: 'Forest', class: 'bg-[var(--earth-forest)]' },
                { name: 'Bark', class: 'bg-[var(--earth-bark)]' },
                { name: 'Clay', class: 'bg-[var(--earth-clay)]' },
              ].map((color) => (
                <div key={color.name} className="text-center">
                  <div className={`w-12 h-12 ${color.class} rounded-lg mx-auto mb-2 shadow-lg`}></div>
                  <p className="text-xs font-medium">{color.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Neon Accents */}
          <div>
            <h3 className="font-medium mb-3">Neon Accents</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'Neon Green', class: 'bg-[var(--neon-green)]' },
                { name: 'Neon Emerald', class: 'bg-[var(--neon-emerald)]' },
                { name: 'Neon Mint', class: 'bg-[var(--neon-mint)]' },
              ].map((color) => (
                <div key={color.name} className="text-center">
                  <div className={`w-12 h-12 ${color.class} rounded-lg mx-auto mb-2 ayur-neon-glow`}></div>
                  <p className="text-xs font-medium">{color.name}</p>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Glassmorphic Components */}
      <Card className="ayur-glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Glassmorphic Components
          </CardTitle>
          <CardDescription>Transparent, blurred effects with subtle borders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Glass Card */}
            <div 
              className={`ayur-glass-card p-6 cursor-pointer transition-all duration-300 ${
                selectedCard === 'glass' ? 'ayur-neon-border scale-105' : ''
              }`}
              onClick={() => setSelectedCard(selectedCard === 'glass' ? null : 'glass')}
            >
              <h3 className="font-medium mb-2">Glass Card</h3>
              <p className="text-sm text-muted-foreground">
                Semi-transparent background with backdrop blur
              </p>
              <Badge className="mt-3 bg-accent/20 text-accent border-accent/30">Interactive</Badge>
            </div>

            {/* Neon Card */}
            <div 
              className={`ayur-glass-card ayur-neon-border p-6 cursor-pointer transition-all duration-300 ${
                selectedCard === 'neon' ? 'ayur-pulse-neon scale-105' : ''
              }`}
              onClick={() => setSelectedCard(selectedCard === 'neon' ? null : 'neon')}
            >
              <h3 className="font-medium mb-2">Neon Border</h3>
              <p className="text-sm text-muted-foreground">
                Glass effect with glowing neon border
              </p>
              <Badge className="mt-3 ayur-neon-text border-accent">Glowing</Badge>
            </div>

            {/* Floating Card */}
            <div 
              className={`ayur-glass-card p-6 ayur-float cursor-pointer transition-all duration-300 ${
                selectedCard === 'floating' ? 'ayur-neon-glow scale-105' : ''
              }`}
              onClick={() => setSelectedCard(selectedCard === 'floating' ? null : 'floating')}
            >
              <h3 className="font-medium mb-2">Floating Element</h3>
              <p className="text-sm text-muted-foreground">
                Animated floating effect with smooth transitions
              </p>
              <Badge className="mt-3 bg-primary/20 text-primary border-primary/30">Animated</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Back */}
      <div className="text-center">
        <Button 
          onClick={() => onNavigate('dashboard')}
          className="ayur-glass-card ayur-neon-border bg-primary/20 hover:bg-primary/30"
        >
          <Leaf className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}