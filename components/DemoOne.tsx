
import React from 'react';
import { Component as GradientHero } from './ui/gradient-bar-hero-section';

const DemoOne: React.FC = () => {
  return (
    <div className="flex w-full min-h-screen justify-center items-center bg-black">
      <GradientHero />
    </div>
  );
};

export { DemoOne };
