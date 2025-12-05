import React from 'react';
import TrafficLights from '../components/TrafficLights';
import StatsBar from '../components/StatsBar';

function HorizontalTrafficLight() {
  return (
    <div className="flex flex-col lg:flex-row items-start gap-6">
      <TrafficLights direction="horizontal" />
      <StatsBar direction="horizontal" />
    </div>
  );
}

export default HorizontalTrafficLight;