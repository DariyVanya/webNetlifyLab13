import React from 'react';
import TrafficLights from '../components/TrafficLights';
import StatsBar from '../components/StatsBar';

function VerticalTrafficLight() {
  return (
    <div className="flex flex-col lg:flex-row items-start gap-6">
      <TrafficLights direction="vertical" />
      <StatsBar direction="vertical" />
    </div>
  );
}

export default VerticalTrafficLight;